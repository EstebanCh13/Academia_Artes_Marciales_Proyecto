// Espera a que toda la estructura HTML esté lista antes de ejecutar el código de Eventos
document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // Catálogos cargados desde js/eventos-datos.js para compartir información con evento.html
    const EVENTO_DESTACADO = window.EVENTO_DESTACADO_LIGA || { id: 'fight-night-boyaca-2' };
    const TORNEOS_DISPONIBLES = Array.isArray(window.TORNEOS_LIGA) ? window.TORNEOS_LIGA : [];
    const PROXIMOS_EVENTOS = Array.isArray(window.PROXIMOS_EVENTOS_LIGA) ? window.PROXIMOS_EVENTOS_LIGA : [];
    const EVENTOS_ANTERIORES = Array.isArray(window.EVENTOS_ANTERIORES_LIGA) ? window.EVENTOS_ANTERIORES_LIGA : [];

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

    // Crea el enlace hacia la página individual de detalle del evento o torneo
    const construirUrlEvento = (eventoId) => `evento.html?id=${encodeURIComponent(eventoId)}`;

    // Referencias principales del DOM
    const elementos = {
        botonHeroParticipar: document.getElementById('botonHeroParticipar'),
        cuadriculaTorneos: document.getElementById('cuadriculaTorneos'),
        filtrosCalendario: document.getElementById('filtrosCalendario'),
        cuadriculaCalendario: document.getElementById('cuadriculaCalendario'),
        cuadriculaCategorias: document.getElementById('cuadriculaCategorias'),
        tabsClasificacion: document.getElementById('tabsClasificacion'),
        cuerpoTablaClasificacion: document.getElementById('cuerpoTablaClasificacion'),
        listaArchivoEventos: document.getElementById('listaArchivoEventos')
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

            const botonInfo = crearElemento('a', {
                clase: 'boton-ver-info',
                atributos: { href: construirUrlEvento(torneo.id) }
            });
            botonInfo.appendChild(document.createTextNode('Ver información '));
            botonInfo.appendChild(crearElemento('i', { clase: 'fas fa-arrow-right', atributos: { 'aria-hidden': 'true' } }));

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

            const botonDetalles = crearElemento('a', {
                clase: 'boton-ver-info',
                atributos: { href: construirUrlEvento(evento.id) }
            });
            botonDetalles.appendChild(document.createTextNode('Ver detalles '));
            botonDetalles.appendChild(crearElemento('i', { clase: 'fas fa-arrow-right', atributos: { 'aria-hidden': 'true' } }));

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

    // Redirecciona el botón principal Quiero Participar hacia la página completa del evento estelar
    if (elementos.botonHeroParticipar) {
        elementos.botonHeroParticipar.addEventListener('click', () => {
            window.location.href = construirUrlEvento(EVENTO_DESTACADO.id);
        });
    }

    // Inicialización automática de todos los bloques del apartado Eventos
    renderizarTorneos();
    inicializarFiltrosCalendario();
    renderizarCalendario();
    renderizarCategoriasPeso();
    inicializarTabsClasificacion();
    renderizarTablaClasificacion();
    renderizarArchivoEventos();
});
