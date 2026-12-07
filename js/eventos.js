// Espera a que toda la estructura HTML esté lista antes de ejecutar el código de Eventos
document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // Información del evento estelar que abre desde el botón principal Quiero Participar
    const EVENTO_DESTACADO = Object.freeze({
        id: 'fight-night-boyaca-2',
        insignia: 'Próximo evento oficial',
        titulo: 'Fight Night Boyacá II',
        descripcion: 'Velada estelar de MMA amateur con 12 combates oficiales pactados entre academias y clubes del departamento.',
        datos: [
            { etiqueta: 'Fecha', valor: '15 de enero de 2027' },
            { etiqueta: 'Hora', valor: '6:00 pm (pesaje 10:00 am)' },
            { etiqueta: 'Escenario', valor: 'Coliseo Cubierto, Tunja' },
            { etiqueta: 'Ingreso público', valor: 'Entrada libre hasta completar aforo' }
        ],
        puntos: [
            'Combates pactados a 3 asaltos de 3 minutos bajo reglamento amateur unificado.',
            'Requiere matrícula vigente, certificado médico deportivo y aval del profesor de sede.',
            'Cierre de inscripción de atletas 7 días calendario antes de la velada.'
        ]
    });

    // Catálogo oficial de torneos disponibles integrados en Eventos
    const TORNEOS_DISPONIBLES = Object.freeze([
        {
            id: 'copa-departamental',
            titulo: 'Copa Departamental',
            icono: 'fa-trophy',
            estadoTexto: 'Inscripciones abiertas',
            estadoClase: 'abiertas',
            descripcion: 'Eliminación directa por categoría de peso bajo reglamento unificado de MMA amateur.',
            fechaLugar: '5 de julio · Duitama',
            etiquetas: ['Pluma', 'Ligero', 'Medio', 'Pesado'],
            datosModal: [
                { etiqueta: 'Fecha y sede', valor: '5 de julio · Coliseo Mayor, Duitama' },
                { etiqueta: 'Modalidad', valor: 'Eliminación directa' },
                { etiqueta: 'Valor inscripción', valor: '$40.000 COP' },
                { etiqueta: 'Cupos disponibles', valor: '64 deportistas' }
            ],
            puntosModal: [
                'Llaves oficiales en divisiones Pluma, Ligero, Medio y Pesado.',
                'Entrega de medallería oficial y puntaje válido para el ranking departamental.',
                'Incluye equipo de protección oficial de competencia suministrado por la Liga.'
            ]
        },
        {
            id: 'torneo-interescolar',
            titulo: 'Torneo Interescolar Juvenil',
            icono: 'fa-graduation-cap',
            estadoTexto: 'Próximamente',
            estadoClase: 'proximamente',
            descripcion: 'Competencia formativa entre colegios con convenio, organizada por rangos de edad y peso.',
            fechaLugar: 'Septiembre · Tunja',
            etiquetas: ['Sub-14', 'Sub-16', 'Sub-18'],
            datosModal: [
                { etiqueta: 'Fecha y sede', valor: 'Septiembre · Coliseo Cubierto, Tunja' },
                { etiqueta: 'Categorías', valor: 'Sub-14, Sub-16 y Sub-18' },
                { etiqueta: 'Modalidad', valor: 'Formato formativo controlado' },
                { etiqueta: 'Requisito clave', valor: 'Autorización escrita de acudiente' }
            ],
            puntosModal: [
                'Reglamento adaptado sin golpes al rostro para categorías formativas.',
                'Participación exclusiva de instituciones educativas con convenio y sedes afiliadas.',
                'Supervisión arbitral y acompañamiento médico permanente en tatami.'
            ]
        },
        {
            id: 'liga-anual-adultos',
            titulo: 'Liga Anual Adultos',
            icono: 'fa-ranking-star',
            estadoTexto: 'En curso',
            estadoClase: 'en-curso',
            descripcion: 'Cuatro fechas puntuables durante la temporada. El líder de cada división recibe el cinturón oficial.',
            fechaLugar: 'Marzo – noviembre 2027',
            etiquetas: ['Masculino', 'Femenino'],
            datosModal: [
                { etiqueta: 'Temporada', valor: 'Marzo – noviembre 2027 (4 fechas)' },
                { etiqueta: 'Ramas', valor: 'Masculino y Femenino' },
                { etiqueta: 'Puntuación', valor: '3 pts victoria · 0 pts derrota' },
                { etiqueta: 'Premiación', valor: 'Cinturón oficial de la Liga' }
            ],
            puntosModal: [
                'Sistema de liga todos contra todos por división de peso oficial.',
                'Cada fecha suma puntos acumulables publicados en la tabla de posiciones.',
                'Los campeones de temporada representan a Boyacá en torneos nacionales.'
            ]
        }
    ]);

    // Catálogo del calendario de próximos eventos
    const PROXIMOS_EVENTOS = Object.freeze([
        {
            id: 'copa-mma-calendario',
            tipo: 'torneo',
            dia: '05',
            mes: 'JUL',
            estadoTexto: 'Torneo',
            estadoClase: 'torneo',
            estiloVisual: 'estilo-torneo',
            iconoVisual: 'fa-trophy',
            titulo: 'Copa Departamental de MMA',
            descripcion: 'Competencia por categorías de peso para juveniles y adultos de toda la región.',
            lugar: 'Coliseo Mayor, Duitama · 8:00 am',
            inscripcion: 'Inscripción $40.000 · 64 cupos',
            datosModal: [
                { etiqueta: 'Fecha y hora', valor: '5 de julio · 8:00 am' },
                { etiqueta: 'Lugar', valor: 'Coliseo Mayor, Duitama' },
                { etiqueta: 'Valor', valor: '$40.000 COP' },
                { etiqueta: 'Cupos', valor: '64 deportistas' }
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
            dia: '26',
            mes: 'JUL',
            estadoTexto: 'Últimos cupos',
            estadoClase: 'ultimos',
            estiloVisual: 'estilo-seminario',
            iconoVisual: 'fa-hand-fist',
            titulo: 'Seminario de Grappling',
            descripcion: 'Jornada técnica de lucha y control en suelo dirigida por maestros certificados de la Liga.',
            lugar: 'Villa Olímpica, Sogamoso · 9:00 am',
            inscripcion: 'Inscripción $25.000 · 8 cupos',
            datosModal: [
                { etiqueta: 'Fecha y hora', valor: '26 de julio · 9:00 am a 1:00 pm' },
                { etiqueta: 'Lugar', valor: 'Villa Olímpica, Sogamoso' },
                { etiqueta: 'Valor', valor: '$25.000 COP' },
                { etiqueta: 'Disponibilidad', valor: 'Últimos 8 cupos' }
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
            dia: '16',
            mes: 'AGO',
            estadoTexto: 'Cupos abiertos',
            estadoClase: 'abierto',
            estiloVisual: 'estilo-festival',
            iconoVisual: 'fa-children',
            titulo: 'Festival Infantil de Artes Marciales',
            descripcion: 'Exhibición y combates de iniciación deportiva para menores de 8 a 14 años.',
            lugar: 'Coliseo Municipal, Chiquinquirá · 8:00 am',
            inscripcion: 'Entrada libre · Inscripción con acudiente',
            datosModal: [
                { etiqueta: 'Fecha y hora', valor: '16 de agosto · 8:00 am' },
                { etiqueta: 'Lugar', valor: 'Coliseo Municipal, Chiquinquirá' },
                { etiqueta: 'Costo', valor: 'Entrada libre' },
                { etiqueta: 'Edades', valor: 'Niños y jóvenes de 8 a 14 años' }
            ],
            puntosModal: [
                'Encuentro recreativo y técnico orientado a la disciplina y el juego limpio.',
                'Todos los niños participantes reciben certificado y medalla conmemorativa.',
                'Es obligatorio el acompañamiento y autorización del acudiente.'
            ]
        }
    ]);

    // Categorías oficiales de peso de la Liga
    const CATEGORIAS_PESO = Object.freeze([
        { id: 'paja', nombre: 'Paja', limite: 'hasta 52 kg · F', tablaId: null },
        { id: 'gallo', nombre: 'Gallo', limite: 'hasta 61 kg · F', tablaId: null },
        { id: 'pluma', nombre: 'Pluma', limite: 'hasta 66 kg', tablaId: null },
        { id: 'ligero', nombre: 'Ligero', limite: 'hasta 70 kg', tablaId: 'ligero' },
        { id: 'welter', nombre: 'Welter', limite: 'hasta 77 kg', tablaId: null },
        { id: 'medio', nombre: 'Medio', limite: 'hasta 84 kg', tablaId: 'medio' },
        { id: 'pesado', nombre: 'Pesado', limite: 'hasta 105 kg', tablaId: 'pesado' }
    ]);

    // Tablas de resultados y clasificaciones por división activa
    const CLASIFICACIONES_LIGA = Object.freeze({
        ligero: {
            etiqueta: 'Peso ligero',
            filas: [
                { pos: 1, deportista: 'Andrés Rojas', sede: 'Tunja', pj: 4, v: 4, d: 0, pts: 12 },
                { pos: 2, deportista: 'Mauricio Cely', sede: 'Duitama', pj: 4, v: 3, d: 1, pts: 9 },
                { pos: 3, deportista: 'Brayan Niño', sede: 'Sogamoso', pj: 4, v: 2, d: 2, pts: 6 },
                { pos: 4, deportista: 'Felipe Ochoa', sede: 'Tunja', pj: 4, v: 1, d: 3, pts: 3 },
                { pos: 5, deportista: 'Iván Suárez', sede: 'Duitama', pj: 4, v: 0, d: 4, pts: 0 }
            ]
        },
        medio: {
            etiqueta: 'Peso medio',
            filas: [
                { pos: 1, deportista: 'Wilmer Barón', sede: 'Sogamoso', pj: 4, v: 4, d: 0, pts: 12 },
                { pos: 2, deportista: 'Nicolás Tibaduiza', sede: 'Tunja', pj: 4, v: 3, d: 1, pts: 9 },
                { pos: 3, deportista: 'Esteban Alarcón', sede: 'Duitama', pj: 4, v: 2, d: 2, pts: 6 },
                { pos: 4, deportista: 'Mateo Buitrago', sede: 'Tunja', pj: 4, v: 1, d: 3, pts: 3 }
            ]
        },
        pesado: {
            etiqueta: 'Peso pesado',
            filas: [
                { pos: 1, deportista: 'Camilo Pinzón', sede: 'Sogamoso', pj: 4, v: 4, d: 0, pts: 12 },
                { pos: 2, deportista: 'Sebastián Merchán', sede: 'Tunja', pj: 4, v: 2, d: 2, pts: 6 },
                { pos: 3, deportista: 'Óscar Salamanca', sede: 'Duitama', pj: 4, v: 2, d: 2, pts: 6 },
                { pos: 4, deportista: 'Jhonatan Cristancho', sede: 'Sogamoso', pj: 4, v: 0, d: 4, pts: 0 }
            ]
        }
    });

    // Archivo histórico de eventos anteriores
    const EVENTOS_ANTERIORES = Object.freeze([
        {
            dia: '22',
            mes: 'MAR 26',
            titulo: 'Fight Night Boyacá I',
            lugar: 'Coliseo Cubierto, Tunja',
            resumen: '10 combates · 1.200 asistentes'
        },
        {
            dia: '15',
            mes: 'FEB 26',
            titulo: 'Copa Interescolar de MMA',
            lugar: 'Duitama',
            resumen: '180 estudiantes de 12 colegios'
        },
        {
            dia: '30',
            mes: 'NOV 25',
            titulo: 'Gala de Campeones',
            lugar: 'Teatro Faustino Arias, Tunja',
            resumen: 'Entrega de cinturones y reconocimientos'
        },
        {
            dia: '12',
            mes: 'OCT 25',
            titulo: 'Seminario de Muay Thai',
            lugar: 'Sogamoso',
            resumen: '60 participantes'
        }
    ]);

    // Referencias principales del DOM
    const elementos = {
        botonHeroParticipar: document.getElementById('botonHeroParticipar'),
        cuadriculaTorneos: document.getElementById('cuadriculaTorneos'),
        filtrosCalendario: document.getElementById('filtrosCalendario'),
        cuadriculaCalendario: document.getElementById('cuadriculaCalendario'),
        cuadriculaCategorias: document.getElementById('cuadriculaCategorias'),
        tabsClasificacion: document.getElementById('tabsClasificacion'),
        cuerpoTablaClasificacion: document.getElementById('cuerpoTablaClasificacion'),
        listaArchivoEventos: document.getElementById('listaArchivoEventos'),
        modalEvento: document.getElementById('modalEvento'),
        cerrarModalEvento: document.getElementById('cerrarModalEvento'),
        modalInsignia: document.getElementById('modalEventoInsignia'),
        modalTitulo: document.getElementById('modalEventoTitulo'),
        modalDescripcion: document.getElementById('modalEventoDescripcion'),
        modalDatos: document.getElementById('modalEventoDatos'),
        modalPuntos: document.getElementById('modalEventoPuntos'),
        modalBtnWhatsapp: document.getElementById('modalEventoBtnWhatsapp')
    };

    const estado = {
        tipoEventoActivo: 'todos',
        divisionClasificacionActiva: 'ligero'
    };

    // Crea un nodo HTML con clase, texto y atributos de forma segura
    const crearElemento = (etiqueta, opciones = {}) => {
        const nodo = document.createElement(etiqueta);
        if (opciones.clase) nodo.className = opciones.clase;
        if (opciones.texto !== undefined) nodo.textContent = opciones.texto;
        if (opciones.atributos) {
            Object.entries(opciones.atributos).forEach(([clave, valor]) => {
                nodo.setAttribute(clave, valor);
            });
        }
        return nodo;
    };

    // Abre el modal informativo para cualquier evento destacado, calendario o torneo
    const abrirModalDetalle = (detalle) => {
        if (!elementos.modalEvento || !detalle) return;

        if (elementos.modalInsignia) elementos.modalInsignia.textContent = detalle.insignia;
        if (elementos.modalTitulo) elementos.modalTitulo.textContent = detalle.titulo;
        if (elementos.modalDescripcion) elementos.modalDescripcion.textContent = detalle.descripcion;

        if (elementos.modalDatos) {
            elementos.modalDatos.innerHTML = '';
            detalle.datos.forEach((dato) => {
                const caja = crearElemento('div', { clase: 'dato-modal-caja' });
                caja.appendChild(crearElemento('span', { clase: 'dato-modal-etiqueta', texto: dato.etiqueta }));
                caja.appendChild(crearElemento('span', { clase: 'dato-modal-valor', texto: dato.valor }));
                elementos.modalDatos.appendChild(caja);
            });
        }

        if (elementos.modalPuntos) {
            elementos.modalPuntos.innerHTML = '';
            detalle.puntos.forEach((punto) => {
                const li = crearElemento('li');
                li.appendChild(crearElemento('i', { clase: 'fas fa-check-circle', atributos: { 'aria-hidden': 'true' } }));
                li.appendChild(document.createTextNode(punto));
                elementos.modalPuntos.appendChild(li);
            });
        }

        if (elementos.modalBtnWhatsapp) {
            const mensaje = encodeURIComponent(`Hola, quiero información e inscripción para "${detalle.titulo}" de la Liga de MMA de Boyacá.`);
            elementos.modalBtnWhatsapp.href = `https://wa.me/573104567890?text=${mensaje}`;
        }

        elementos.modalEvento.classList.add('activa');
        document.body.style.overflow = 'hidden';
    };

    // Cierra la ventana modal de evento o torneo
    const cerrarModalDetalle = () => {
        if (!elementos.modalEvento) return;
        elementos.modalEvento.classList.remove('activa');
        document.body.style.overflow = '';
    };

    // Renderiza las 3 tarjetas principales de Torneos Disponibles
    const renderizarTorneos = () => {
        if (!elementos.cuadriculaTorneos) return;
        elementos.cuadriculaTorneos.innerHTML = '';

        const fragmento = document.createDocumentFragment();
        TORNEOS_DISPONIBLES.forEach((torneo) => {
            const tarjeta = crearElemento('article', { clase: 'tarjeta-torneo-detalle' });

            const cabecera = crearElemento('div', { clase: 'torneo-cabecera-tarjeta' });
            const iconoCaja = crearElemento('div', { clase: 'torneo-icono-caja' });
            iconoCaja.appendChild(crearElemento('i', { clase: `fas ${torneo.icono}`, atributos: { 'aria-hidden': 'true' } }));
            const insignia = crearElemento('span', {
                clase: `torneo-insignia ${torneo.estadoClase}`,
                texto: torneo.estadoTexto
            });
            cabecera.append(iconoCaja, insignia);

            const titulo = crearElemento('h3', { clase: 'torneo-titulo', texto: torneo.titulo });
            const descripcion = crearElemento('p', { clase: 'torneo-descripcion', texto: torneo.descripcion });

            const fechaLinea = crearElemento('div', { clase: 'torneo-fecha-linea' });
            fechaLinea.appendChild(crearElemento('i', { clase: 'far fa-calendar-alt', atributos: { 'aria-hidden': 'true' } }));
            fechaLinea.appendChild(document.createTextNode(torneo.fechaLugar));

            const pills = crearElemento('div', { clase: 'torneo-pills' });
            torneo.etiquetas.forEach((etiqueta) => {
                pills.appendChild(crearElemento('span', { clase: 'torneo-pill', texto: etiqueta }));
            });

            const botonInfo = crearElemento('button', {
                clase: 'boton-ver-info',
                atributos: { type: 'button' }
            });
            botonInfo.appendChild(document.createTextNode('Ver información '));
            botonInfo.appendChild(crearElemento('i', { clase: 'fas fa-arrow-right', atributos: { 'aria-hidden': 'true' } }));
            botonInfo.addEventListener('click', () => {
                abrirModalDetalle({
                    insignia: torneo.estadoTexto,
                    titulo: torneo.titulo,
                    descripcion: torneo.descripcion,
                    datos: torneo.datosModal,
                    puntos: torneo.puntosModal
                });
            });

            tarjeta.append(cabecera, titulo, descripcion, fechaLinea, pills, botonInfo);
            fragmento.appendChild(tarjeta);
        });

        elementos.cuadriculaTorneos.appendChild(fragmento);
    };

    // Construye los filtros de tipo para el calendario de Próximos Eventos
    const inicializarFiltrosCalendario = () => {
        if (!elementos.filtrosCalendario) return;
        elementos.filtrosCalendario.innerHTML = '';

        const tipos = [
            { id: 'todos', etiqueta: 'Todos' },
            { id: 'torneo', etiqueta: 'Torneos' },
            { id: 'seminario', etiqueta: 'Seminarios' },
            { id: 'festival', etiqueta: 'Festivales' }
        ];

        tipos.forEach((tipo) => {
            const boton = crearElemento('button', {
                clase: `filtro-evento-boton${estado.tipoEventoActivo === tipo.id ? ' activo' : ''}`,
                texto: tipo.etiqueta,
                atributos: {
                    type: 'button',
                    role: 'tab',
                    'data-tipo': tipo.id,
                    'aria-selected': String(estado.tipoEventoActivo === tipo.id)
                }
            });

            boton.addEventListener('click', () => {
                estado.tipoEventoActivo = tipo.id;
                elementos.filtrosCalendario.querySelectorAll('.filtro-evento-boton').forEach((item) => {
                    const activo = item.getAttribute('data-tipo') === estado.tipoEventoActivo;
                    item.classList.toggle('activo', activo);
                    item.setAttribute('aria-selected', String(activo));
                });
                renderizarCalendario();
            });

            elementos.filtrosCalendario.appendChild(boton);
        });
    };

    // Renderiza las tarjetas filtradas de Próximos Eventos sin imágenes externas
    const renderizarCalendario = () => {
        if (!elementos.cuadriculaCalendario) return;
        elementos.cuadriculaCalendario.innerHTML = '';

        const eventosFiltrados = PROXIMOS_EVENTOS.filter(
            (ev) => estado.tipoEventoActivo === 'todos' || ev.tipo === estado.tipoEventoActivo
        );

        const fragmento = document.createDocumentFragment();
        eventosFiltrados.forEach((evento) => {
            const tarjeta = crearElemento('article', { clase: 'tarjeta-calendario' });

            const visual = crearElemento('div', { clase: 'calendario-cabecera-visual' });
            const marcador = crearElemento('div', { clase: `imagen-marcador ${evento.estiloVisual}` });
            marcador.appendChild(crearElemento('i', { clase: `fas ${evento.iconoVisual}`, atributos: { 'aria-hidden': 'true' } }));

            const fechaCaja = crearElemento('div', { clase: 'calendario-fecha-caja' });
            fechaCaja.appendChild(crearElemento('span', { clase: 'dia', texto: evento.dia }));
            fechaCaja.appendChild(crearElemento('span', { clase: 'mes', texto: evento.mes }));

            const estadoPill = crearElemento('span', {
                clase: `calendario-estado-pill ${evento.estadoClase}`,
                texto: evento.estadoTexto
            });

            visual.append(marcador, fechaCaja, estadoPill);

            const cuerpo = crearElemento('div', { clase: 'calendario-cuerpo' });
            cuerpo.appendChild(crearElemento('h3', { clase: 'calendario-titulo', texto: evento.titulo }));
            cuerpo.appendChild(crearElemento('p', { clase: 'calendario-descripcion', texto: evento.descripcion }));

            const meta = crearElemento('div', { clase: 'calendario-meta' });
            const lineaLugar = crearElemento('span');
            lineaLugar.appendChild(crearElemento('i', { clase: 'fas fa-map-marker-alt', atributos: { 'aria-hidden': 'true' } }));
            lineaLugar.appendChild(document.createTextNode(evento.lugar));

            const lineaInscripcion = crearElemento('span');
            lineaInscripcion.appendChild(crearElemento('i', { clase: 'fas fa-ticket', atributos: { 'aria-hidden': 'true' } }));
            lineaInscripcion.appendChild(document.createTextNode(evento.inscripcion));

            meta.append(lineaLugar, lineaInscripcion);

            const botonDetalles = crearElemento('button', {
                clase: 'boton-ver-info',
                atributos: { type: 'button' }
            });
            botonDetalles.appendChild(document.createTextNode('Ver detalles '));
            botonDetalles.appendChild(crearElemento('i', { clase: 'fas fa-arrow-right', atributos: { 'aria-hidden': 'true' } }));
            botonDetalles.addEventListener('click', () => {
                abrirModalDetalle({
                    insignia: evento.estadoTexto,
                    titulo: evento.titulo,
                    descripcion: evento.descripcion,
                    datos: evento.datosModal,
                    puntos: evento.puntosModal
                });
            });

            cuerpo.append(meta, botonDetalles);
            tarjeta.append(visual, cuerpo);
            fragmento.appendChild(tarjeta);
        });

        elementos.cuadriculaCalendario.appendChild(fragmento);
    };

    // Renderiza las 7 categorías de peso oficiales y enlaza las divisiones con tabla activa
    const renderizarCategoriasPeso = () => {
        if (!elementos.cuadriculaCategorias) return;
        elementos.cuadriculaCategorias.innerHTML = '';

        const fragmento = document.createDocumentFragment();
        CATEGORIAS_PESO.forEach((cat) => {
            const tieneTabla = Boolean(cat.tablaId);
            const etiqueta = tieneTabla ? 'button' : 'div';
            const tarjeta = crearElemento(etiqueta, {
                clase: `tarjeta-categoria-peso${tieneTabla ? ' interactiva' : ''}${estado.divisionClasificacionActiva === cat.tablaId ? ' resaltada' : ''}`,
                atributos: tieneTabla
                    ? { type: 'button', title: `Ver tabla de ${cat.nombre}`, 'data-tabla-id': cat.tablaId }
                    : {}
            });

            tarjeta.appendChild(crearElemento('span', { clase: 'categoria-peso-nombre', texto: cat.nombre }));
            tarjeta.appendChild(crearElemento('span', { clase: 'categoria-peso-limite', texto: cat.limite }));

            if (tieneTabla) {
                tarjeta.addEventListener('click', () => {
                    seleccionarDivisionClasificacion(cat.tablaId);
                    document.getElementById('clasificaciones')?.scrollIntoView({ behavior: 'smooth' });
                });
            }

            fragmento.appendChild(tarjeta);
        });

        elementos.cuadriculaCategorias.appendChild(fragmento);
    };

    // Cambia la división activa en la tabla de Resultados y Clasificaciones
    const seleccionarDivisionClasificacion = (divisionId) => {
        if (!CLASIFICACIONES_LIGA[divisionId]) return;
        estado.divisionClasificacionActiva = divisionId;

        if (elementos.tabsClasificacion) {
            elementos.tabsClasificacion.querySelectorAll('.tab-clasificacion-boton').forEach((boton) => {
                const activo = boton.getAttribute('data-division') === divisionId;
                boton.classList.toggle('activo', activo);
                boton.setAttribute('aria-selected', String(activo));
            });
        }

        renderizarCategoriasPeso();
        renderizarTablaClasificacion();
    };

    // Genera las pestañas de la tabla de clasificación
    const inicializarTabsClasificacion = () => {
        if (!elementos.tabsClasificacion) return;
        elementos.tabsClasificacion.innerHTML = '';

        Object.entries(CLASIFICACIONES_LIGA).forEach(([id, division]) => {
            const boton = crearElemento('button', {
                clase: `tab-clasificacion-boton${estado.divisionClasificacionActiva === id ? ' activo' : ''}`,
                texto: division.etiqueta,
                atributos: {
                    type: 'button',
                    role: 'tab',
                    'data-division': id,
                    'aria-selected': String(estado.divisionClasificacionActiva === id)
                }
            });

            boton.addEventListener('click', () => seleccionarDivisionClasificacion(id));
            elementos.tabsClasificacion.appendChild(boton);
        });
    };

    // Renderiza las filas de la tabla de posiciones según la división seleccionada
    const renderizarTablaClasificacion = () => {
        if (!elementos.cuerpoTablaClasificacion) return;
        elementos.cuerpoTablaClasificacion.innerHTML = '';

        const division = CLASIFICACIONES_LIGA[estado.divisionClasificacionActiva];
        if (!division) return;

        const fragmento = document.createDocumentFragment();
        division.filas.forEach((fila) => {
            const tr = crearElemento('tr');

            const tdPos = crearElemento('td');
            tdPos.appendChild(crearElemento('span', {
                clase: `posicion-circulo${fila.pos === 1 ? ' primero' : ''}`,
                texto: String(fila.pos)
            }));

            const tdDeportista = crearElemento('td', { clase: 'celda-deportista', texto: fila.deportista });
            const tdSede = crearElemento('td', { texto: fila.sede });
            const tdPj = crearElemento('td', { texto: String(fila.pj) });
            const tdV = crearElemento('td', { clase: 'celda-victorias', texto: String(fila.v) });
            const tdD = crearElemento('td', { clase: 'celda-derrotas', texto: String(fila.d) });
            const tdPts = crearElemento('td', { clase: 'celda-puntos', texto: String(fila.pts) });

            tr.append(tdPos, tdDeportista, tdSede, tdPj, tdV, tdD, tdPts);
            fragmento.appendChild(tr);
        });

        elementos.cuerpoTablaClasificacion.appendChild(fragmento);
    };

    // Renderiza el archivo histórico de eventos anteriores
    const renderizarArchivoEventos = () => {
        if (!elementos.listaArchivoEventos) return;
        elementos.listaArchivoEventos.innerHTML = '';

        const fragmento = document.createDocumentFragment();
        EVENTOS_ANTERIORES.forEach((item) => {
            const fila = crearElemento('article', { clase: 'archivo-fila' });

            const fecha = crearElemento('div', { clase: 'archivo-fecha' });
            fecha.appendChild(crearElemento('span', { clase: 'dia', texto: item.dia }));
            fecha.appendChild(crearElemento('span', { clase: 'mes', texto: item.mes }));

            const info = crearElemento('div');
            info.appendChild(crearElemento('h3', { clase: 'archivo-titulo', texto: item.titulo }));
            const lugar = crearElemento('div', { clase: 'archivo-lugar' });
            lugar.appendChild(crearElemento('i', { clase: 'fas fa-map-marker-alt', atributos: { 'aria-hidden': 'true' } }));
            lugar.appendChild(document.createTextNode(item.lugar));
            info.appendChild(lugar);

            const resumen = crearElemento('p', { clase: 'archivo-resumen', texto: item.resumen });
            const estadoBadge = crearElemento('span', { clase: 'archivo-estado', texto: 'Finalizado' });

            fila.append(fecha, info, resumen, estadoBadge);
            fragmento.appendChild(fila);
        });

        elementos.listaArchivoEventos.appendChild(fragmento);
    };

    // Eventos del botón hero y del modal de eventos/torneos
    if (elementos.botonHeroParticipar) {
        elementos.botonHeroParticipar.addEventListener('click', () => abrirModalDetalle(EVENTO_DESTACADO));
    }

    if (elementos.cerrarModalEvento) {
        elementos.cerrarModalEvento.addEventListener('click', cerrarModalDetalle);
    }

    if (elementos.modalEvento) {
        elementos.modalEvento.addEventListener('click', (evento) => {
            const tarjeta = elementos.modalEvento.querySelector('.modal-evento-tarjeta');
            if (tarjeta && !tarjeta.contains(evento.target)) {
                cerrarModalDetalle();
            }
        });
    }

    document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape' && elementos.modalEvento?.classList.contains('activa')) {
            cerrarModalDetalle();
        }
    });

    // Inicialización automática de todos los bloques del apartado Eventos
    renderizarTorneos();
    inicializarFiltrosCalendario();
    renderizarCalendario();
    renderizarCategoriasPeso();
    inicializarTabsClasificacion();
    renderizarTablaClasificacion();
    renderizarArchivoEventos();
});
