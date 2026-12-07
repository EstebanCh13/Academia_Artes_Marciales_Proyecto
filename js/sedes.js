// Módulo automatizado para el apartado de Sedes - Liga de MMA de Boyacá. Centraliza el catálogo oficial de sedes, filtros interactivos, estado de apertura en tiempo real, copiado rápido y modal de mapa/horarios.
document.addEventListener('DOMContentLoaded', () => {
    'use strict';

// Catálogo único de sedes oficiales.

    const SEDES_OFICIALES = Object.freeze([
        {
            id: 'tunja',
            nombre: 'Sede Tunja',
            ciudad: 'Tunja',
            esPrincipal: true,
            etiquetaFoto: 'Octágono oficial · Centro',
            imagen: '../img/sede-tunja.svg',
            imagenAlt: 'Instalaciones de la Sede Tunja con octágono oficial y sacos de entrenamiento',
            iconoRespaldo: 'fa-dumbbell',
            direccion: 'Cra. 10 #20-45, Centro, Tunja',
            telefono: '+57 310 456 7890',
            telefonoEnlace: '+573104567890',
            whatsapp: '573104567890',
            correo: 'tunja@ligammaboyaca.co',
            horarioTexto: 'Lun a Sáb · 5:00 pm – 9:00 pm',
            diasOperacion: [1, 2, 3, 4, 5, 6],
            horaApertura: 17,
            horaCierre: 21,
            coordenadas: { lat: 5.5353, lng: -73.3678 },
            referenciaLlegada: 'Ubicada en el sector Centro de Tunja, a dos cuadras de la Plaza de Bolívar. Acceso peatonal directo y parqueadero aliado sobre la Carrera 10.',
            actividades: ['MMA adultos', 'Boxeo', 'Grappling', 'Preparación física'],
            horariosDetalle: [
                { disciplina: 'Boxeo técnico', dias: 'Lun, Mié y Vie', horario: '5:00 pm – 6:15 pm', nivel: 'Todos los niveles' },
                { disciplina: 'MMA adultos', dias: 'Lun a Vie', horario: '6:30 pm – 8:00 pm', nivel: 'Básico y competitivo' },
                { disciplina: 'Grappling No-Gi', dias: 'Mar y Jue', horario: '7:30 pm – 9:00 pm', nivel: 'Intermedio / Avanzado' },
                { disciplina: 'Preparación física y sparring', dias: 'Sábados', horario: '5:00 pm – 8:00 pm', nivel: 'Selección y recreativo' }
            ]
        },
        {
            id: 'duitama',
            nombre: 'Sede Duitama',
            ciudad: 'Duitama',
            esPrincipal: false,
            etiquetaFoto: 'Área de tatami · Grappling',
            imagen: '../img/sede-duitama.svg',
            imagenAlt: 'Atletas practicando Grappling y Jiu-Jitsu en la Sede Duitama',
            iconoRespaldo: 'fa-hand-fist',
            direccion: 'Cll. 15 #12-30, Duitama',
            telefono: '+57 311 222 3344',
            telefonoEnlace: '+573112223344',
            whatsapp: '573112223344',
            correo: 'duitama@ligammaboyaca.co',
            horarioTexto: 'Lun a Vie · 6:00 pm – 9:00 pm',
            diasOperacion: [1, 2, 3, 4, 5],
            horaApertura: 18,
            horaCierre: 21,
            coordenadas: { lat: 5.8245, lng: -73.0341 },
            referenciaLlegada: 'Sobre la Calle 15 en zona céntrica de Duitama, a pocos minutos del Parque Los Libertadores y con rutas de transporte urbano en la esquina.',
            actividades: ['MMA juvenil', 'Muay Thai', 'Jiu-jitsu brasileño'],
            horariosDetalle: [
                { disciplina: 'MMA juvenil (12 a 17 años)', dias: 'Lun, Mié y Vie', horario: '6:00 pm – 7:15 pm', nivel: 'Formativo' },
                { disciplina: 'Muay Thai', dias: 'Mar y Jue', horario: '6:30 pm – 8:00 pm', nivel: 'Todos los niveles' },
                { disciplina: 'Jiu-jitsu brasileño (Gi / No-Gi)', dias: 'Lun a Vie', horario: '7:30 pm – 9:00 pm', nivel: 'Principiantes y avanzados' }
            ]
        },
        {
            id: 'sogamoso',
            nombre: 'Sede Sogamoso',
            ciudad: 'Sogamoso',
            esPrincipal: false,
            etiquetaFoto: 'Zona de striking · Sugamuxi',
            imagen: '../img/sede-sogamoso.svg',
            imagenAlt: 'Entrenamiento de Striking y Lucha Olímpica en la Sede Sogamoso',
            iconoRespaldo: 'fa-fire',
            direccion: 'Av. Villa Olímpica #8-12, Sogamoso',
            telefono: '+57 312 987 6543',
            telefonoEnlace: '+573129876543',
            whatsapp: '573129876543',
            correo: 'sogamoso@ligammaboyaca.co',
            horarioTexto: 'Mar a Sáb · 4:00 pm – 8:00 pm',
            diasOperacion: [2, 3, 4, 5, 6],
            horaApertura: 16,
            horaCierre: 20,
            coordenadas: { lat: 5.7143, lng: -72.9339 },
            referenciaLlegada: 'Frente al corredor deportivo de la Villa Olímpica de Sogamoso, con amplia zona de acceso y estacionamiento para bicicletas y vehículos.',
            actividades: ['MMA adultos', 'Lucha olímpica', 'Acondicionamiento'],
            horariosDetalle: [
                { disciplina: 'Acondicionamiento físico de combate', dias: 'Mar a Vie', horario: '4:00 pm – 5:15 pm', nivel: 'Todos los niveles' },
                { disciplina: 'Lucha olímpica aplicada a MMA', dias: 'Mar, Jue y Sáb', horario: '5:30 pm – 7:00 pm', nivel: 'Intermedio y competitivo' },
                { disciplina: 'MMA adultos integral', dias: 'Mié, Vie y Sáb', horario: '6:30 pm – 8:00 pm', nivel: 'Básico y avanzado' }
            ]
        }
    ]);

    // Referencias principales del DOM
    const elementos = {
        bannerSubtitulo: document.getElementById('bannerSubtituloSedes'),
        filtrosCiudad: document.getElementById('filtrosCiudad'),
        selectorActividad: document.getElementById('selectorActividad'),
        conteoSedes: document.getElementById('conteoSedes'),
        listaSedes: document.getElementById('listaSedes'),
        estadoVacio: document.getElementById('estadoVacioSedes'),
        botonLimpiarFiltros: document.getElementById('botonLimpiarFiltros'),
        modalSede: document.getElementById('modalSede'),
        cerrarModalSede: document.getElementById('cerrarModalSede'),
        modalTitulo: document.getElementById('modalSedeTitulo'),
        modalInsignia: document.getElementById('modalSedeInsignia'),
        modalEstado: document.getElementById('modalSedeEstado'),
        modalDireccion: document.getElementById('modalSedeDireccion'),
        modalCopiarDireccion: document.getElementById('modalCopiarDireccion'),
        modalMapa: document.getElementById('modalSedeMapa'),
        modalReferencia: document.getElementById('modalSedeReferencia'),
        modalHorarioResumen: document.getElementById('modalSedeHorarioResumen'),
        modalTablaHorarios: document.getElementById('modalSedeTablaHorarios'),
        modalBtnGoogleMaps: document.getElementById('modalBtnGoogleMaps'),
        modalBtnWhatsapp: document.getElementById('modalBtnWhatsapp'),
        modalBtnLlamar: document.getElementById('modalBtnLlamar'),
        tabBtnUbicacion: document.getElementById('tabBtnUbicacion'),
        tabBtnHorarios: document.getElementById('tabBtnHorarios'),
        panelUbicacion: document.getElementById('panelUbicacion'),
        panelHorarios: document.getElementById('panelHorarios'),
        toast: document.getElementById('toastNotificacion'),
        toastMensaje: document.getElementById('toastMensaje')
    };

    // Estado reactivo de filtros y modal
    const estado = {
        ciudadActiva: 'todas',
        actividadActiva: 'todas',
        sedeModalId: null,
        temporizadorToast: null
    };

    // Crea un nodo HTML con clase y texto seguro para evitar inyecciones.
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

    //Calcula si la sede está abierta según la hora oficial de Colombia (UTC-5).
    const obtenerEstadoApertura = (sede) => {
        try {
            const ahora = new Date();
            const partes = new Intl.DateTimeFormat('en-US', {
                timeZone: 'America/Bogota',
                weekday: 'short',
                hour: 'numeric',
                hour12: false
            }).formatToParts(ahora);

            const mapaDias = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
            const diaTexto = partes.find((p) => p.type === 'weekday')?.value;
            const horaTexto = partes.find((p) => p.type === 'hour')?.value;
            const diaActual = mapaDias[diaTexto] ?? ahora.getDay();
            const horaActual = Number.parseInt(horaTexto, 10) % 24;

            const abierto =
                sede.diasOperacion.includes(diaActual) &&
                horaActual >= sede.horaApertura &&
                horaActual < sede.horaCierre;

            return {
                abierto,
                texto: abierto ? 'Abierto ahora' : 'Cerrado ahora',
                clase: abierto ? 'abierta' : 'cerrada'
            };
        } catch {
            return {
                abierto: false,
                texto: 'Horario habitual',
                clase: 'cerrada'
            };
        }
    };

    // Muestra una notificación temporal discreta al usuario.
    const mostrarToast = (mensaje) => {
        if (!elementos.toast || !elementos.toastMensaje) return;
        elementos.toastMensaje.textContent = mensaje;
        elementos.toast.classList.add('visible');

        if (estado.temporizadorToast) {
            clearTimeout(estado.temporizadorToast);
        }
        estado.temporizadorToast = setTimeout(() => {
            elementos.toast.classList.remove('visible');
        }, 2600);
    };

    // Copia una dirección al portapapeles con respaldo compatible en navegadores locales.
    const copiarTexto = async (texto, mensajeExito = 'Dirección copiada al portapapeles') => {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(texto);
            } else {
                const areaTemporal = document.createElement('textarea');
                areaTemporal.value = texto;
                areaTemporal.style.position = 'fixed';
                areaTemporal.style.opacity = '0';
                document.body.appendChild(areaTemporal);
                areaTemporal.select();
                document.execCommand('copy');
                areaTemporal.remove();
            }
            mostrarToast(mensajeExito);
        } catch {
            mostrarToast('No fue posible copiar automáticamente');
        }
    };

    // Genera la URL embebida de OpenStreetMap centrada en las coordenadas de la sede.
    const construirUrlMapaEmbebido = ({ lat, lng }) => {
        const delta = 0.008;
        const bbox = [lng - delta, lat - delta, lng + delta, lat + delta].join(',');
        return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${lat},${lng}`;
    };

    // Genera el enlace externo directo a Google Maps.
    const construirUrlGoogleMaps = (sede) =>
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${sede.direccion}, Boyacá, Colombia`)}`;

    // Actualiza automáticamente el subtítulo del banner según el total de sedes activas.
    const actualizarSubtituloBanner = () => {
        if (!elementos.bannerSubtitulo) return;
        const total = SEDES_OFICIALES.length;
        const numeroEnPalabras = { 1: 'Una sede oficial', 2: 'Dos sedes oficiales', 3: 'Tres sedes oficiales', 4: 'Cuatro sedes oficiales' };
        const prefijo = numeroEnPalabras[total] || `${total} sedes oficiales`;
        elementos.bannerSubtitulo.textContent = `${prefijo} en Boyacá para entrenar MMA cerca de ti.`;
    };

    // Construye automáticamente los botones de filtro por ciudad y el selector de disciplinas.
    const inicializarControlesFiltro = () => {
        if (elementos.filtrosCiudad) {
            elementos.filtrosCiudad.innerHTML = '';

            const opcionesCiudad = [
                { valor: 'todas', etiqueta: `Todas (${SEDES_OFICIALES.length})` },
                ...SEDES_OFICIALES.map((sede) => ({ valor: sede.ciudad, etiqueta: sede.ciudad }))
            ];

            opcionesCiudad.forEach((opcion) => {
                const boton = crearElemento('button', {
                    clase: `filtro-ciudad-boton${estado.ciudadActiva === opcion.valor ? ' activo' : ''}`,
                    texto: opcion.etiqueta,
                    atributos: {
                        type: 'button',
                        role: 'tab',
                        'data-ciudad': opcion.valor,
                        'aria-selected': String(estado.ciudadActiva === opcion.valor)
                    }
                });

                boton.addEventListener('click', () => {
                    estado.ciudadActiva = opcion.valor;
                    actualizarEstadoBotonesCiudad();
                    renderizarSedes();
                });

                elementos.filtrosCiudad.appendChild(boton);
            });
        }

        if (elementos.selectorActividad) {
            const actividadesUnicas = [...new Set(SEDES_OFICIALES.flatMap((sede) => sede.actividades))]
                .sort((a, b) => a.localeCompare(b, 'es'));

            actividadesUnicas.forEach((actividad) => {
                const opcion = crearElemento('option', {
                    texto: actividad,
                    atributos: { value: actividad }
                });
                elementos.selectorActividad.appendChild(opcion);
            });

            elementos.selectorActividad.addEventListener('change', (evento) => {
                estado.actividadActiva = evento.target.value;
                renderizarSedes();
            });
        }
    };

    const actualizarEstadoBotonesCiudad = () => {
        if (!elementos.filtrosCiudad) return;
        elementos.filtrosCiudad.querySelectorAll('.filtro-ciudad-boton').forEach((boton) => {
            const activo = boton.getAttribute('data-ciudad') === estado.ciudadActiva;
            boton.classList.toggle('activo', activo);
            boton.setAttribute('aria-selected', String(activo));
        });
    };

    // Crea la tarjeta HTML completa para una sede respetando el diseño alternado.
    const construirTarjetaSede = (sede, indice) => {
        const esPar = indice % 2 === 1;
        const estadoApertura = obtenerEstadoApertura(sede);

        const tarjeta = crearElemento('article', {
            clase: `tarjeta-sede-detalle ${esPar ? 'tarjeta-par' : 'tarjeta-impar'}`,
            atributos: { 'data-sede-id': sede.id }
        });

        // 1. Bloque de fotografía con respaldo automático
        const contImagen = crearElemento('div', { clase: 'sede-imagen-contenedor' });
        const imagen = crearElemento('img', {
            atributos: {
                src: sede.imagen,
                alt: sede.imagenAlt,
                loading: 'lazy'
            }
        });

        imagen.addEventListener('error', () => {
            imagen.remove();
            const respaldo = crearElemento('div', { clase: 'sede-imagen-respaldo' });
            respaldo.appendChild(crearElemento('i', { clase: `fas ${sede.iconoRespaldo}`, atributos: { 'aria-hidden': 'true' } }));
            respaldo.appendChild(crearElemento('span', { texto: sede.nombre }));
            contImagen.appendChild(respaldo);
        });

        const etiquetaFoto = crearElemento('span', { clase: 'sede-etiqueta-foto' });
        etiquetaFoto.appendChild(crearElemento('i', { clase: 'fas fa-shield-halved', atributos: { 'aria-hidden': 'true' } }));
        etiquetaFoto.appendChild(document.createTextNode(sede.etiquetaFoto));

        contImagen.append(imagen, etiquetaFoto);

        // 2. Bloque informativo de la sede
        const contInfo = crearElemento('div', { clase: 'sede-info' });

        // Cabecera: título, insignia principal opcional y estado en vivo
        const cabecera = crearElemento('div', { clase: 'sede-cabecera-info' });
        cabecera.appendChild(crearElemento('h2', { clase: 'sede-titulo', texto: sede.nombre }));

        if (sede.esPrincipal) {
            cabecera.appendChild(crearElemento('span', {
                clase: 'sede-insignia-principal',
                texto: 'Sede principal'
            }));
        }

        cabecera.appendChild(crearElemento('span', {
            clase: `estado-apertura ${estadoApertura.clase}`,
            texto: estadoApertura.texto
        }));

        // Lista de contacto y horario
        const listaDatos = crearElemento('ul', { clase: 'sede-datos-lista' });

        // Fila dirección + botón copiar
        const itemDireccion = crearElemento('li', { clase: 'sede-dato-item' });
        itemDireccion.appendChild(crearElemento('i', { clase: 'fas fa-map-marker-alt icono-dato', atributos: { 'aria-hidden': 'true' } }));
        itemDireccion.appendChild(crearElemento('span', { texto: sede.direccion }));
        const btnCopiar = crearElemento('button', {
            clase: 'boton-copiar-mini',
            atributos: {
                type: 'button',
                'aria-label': `Copiar dirección de ${sede.nombre}`,
                title: 'Copiar dirección'
            }
        });
        btnCopiar.appendChild(crearElemento('i', { clase: 'far fa-copy', atributos: { 'aria-hidden': 'true' } }));
        btnCopiar.appendChild(document.createTextNode('Copiar'));
        btnCopiar.addEventListener('click', () => {
            copiarTexto(sede.direccion, `Dirección de ${sede.nombre} copiada`);
        });
        itemDireccion.appendChild(btnCopiar);

        // Fila teléfono
        const itemTelefono = crearElemento('li', { clase: 'sede-dato-item' });
        itemTelefono.appendChild(crearElemento('i', { clase: 'fas fa-phone icono-dato', atributos: { 'aria-hidden': 'true' } }));
        itemTelefono.appendChild(crearElemento('a', {
            texto: sede.telefono,
            atributos: { href: `tel:${sede.telefonoEnlace}` }
        }));

        // Fila correo
        const itemCorreo = crearElemento('li', { clase: 'sede-dato-item' });
        itemCorreo.appendChild(crearElemento('i', { clase: 'fas fa-envelope icono-dato', atributos: { 'aria-hidden': 'true' } }));
        itemCorreo.appendChild(crearElemento('a', {
            texto: sede.correo,
            atributos: { href: `mailto:${sede.correo}` }
        }));

        // Fila horario
        const itemHorario = crearElemento('li', { clase: 'sede-dato-item' });
        itemHorario.appendChild(crearElemento('i', { clase: 'far fa-clock icono-dato', atributos: { 'aria-hidden': 'true' } }));
        itemHorario.appendChild(crearElemento('span', { texto: sede.horarioTexto }));

        listaDatos.append(itemDireccion, itemTelefono, itemCorreo, itemHorario);

        // Bloque de actividades interactivas
        const bloqueActividades = crearElemento('div', { clase: 'sede-actividades-bloque' });
        bloqueActividades.appendChild(crearElemento('span', {
            clase: 'sede-actividades-titulo',
            texto: 'Actividades en la sede'
        }));

        const listaPills = crearElemento('div', { clase: 'sede-actividades-lista' });
        sede.actividades.forEach((actividad) => {
            const estaResaltada = estado.actividadActiva === actividad;
            const pill = crearElemento('button', {
                clase: `actividad-pill${estaResaltada ? ' resaltada' : ''}`,
                texto: actividad,
                atributos: {
                    type: 'button',
                    title: estaResaltada ? 'Quitar filtro de disciplina' : `Filtrar sedes con ${actividad}`
                }
            });

            pill.addEventListener('click', () => {
                estado.actividadActiva = estaResaltada ? 'todas' : actividad;
                if (elementos.selectorActividad) {
                    elementos.selectorActividad.value = estado.actividadActiva;
                }
                renderizarSedes();
            });

            listaPills.appendChild(pill);
        });
        bloqueActividades.appendChild(listaPills);

        // Botones de acción inferiores
        const contAcciones = crearElemento('div', { clase: 'sede-acciones' });

        const btnComoLlegar = crearElemento('button', {
            clase: 'boton-como-llegar',
            atributos: { type: 'button' }
        });
        btnComoLlegar.appendChild(document.createTextNode('Cómo llegar '));
        btnComoLlegar.appendChild(crearElemento('i', { clase: 'fas fa-arrow-right', atributos: { 'aria-hidden': 'true' } }));
        btnComoLlegar.addEventListener('click', () => abrirModalSede(sede.id, 'ubicacion'));

        const btnHorarios = crearElemento('button', {
            clase: 'boton-horarios-secundario',
            atributos: { type: 'button' }
        });
        btnHorarios.appendChild(crearElemento('i', { clase: 'far fa-calendar-alt', atributos: { 'aria-hidden': 'true' } }));
        btnHorarios.appendChild(document.createTextNode('Ver horarios'));
        btnHorarios.addEventListener('click', () => abrirModalSede(sede.id, 'horarios'));

        contAcciones.append(btnComoLlegar, btnHorarios);

        contInfo.append(cabecera, listaDatos, bloqueActividades, contAcciones);
        tarjeta.append(contImagen, contInfo);

        return tarjeta;
    };

    // Filtra y renderiza las sedes visibles en pantalla.
    const renderizarSedes = () => {
        if (!elementos.listaSedes) return;

        const sedesFiltradas = SEDES_OFICIALES.filter((sede) => {
            const coincideCiudad = estado.ciudadActiva === 'todas' || sede.ciudad === estado.ciudadActiva;
            const coincideActividad =
                estado.actividadActiva === 'todas' || sede.actividades.includes(estado.actividadActiva);
            return coincideCiudad && coincideActividad;
        });

        elementos.listaSedes.innerHTML = '';

        if (elementos.conteoSedes) {
            elementos.conteoSedes.textContent = `Mostrando ${sedesFiltradas.length} de ${SEDES_OFICIALES.length} sedes`;
        }

        if (sedesFiltradas.length === 0) {
            if (elementos.estadoVacio) elementos.estadoVacio.hidden = false;
            return;
        }

        if (elementos.estadoVacio) elementos.estadoVacio.hidden = true;

        const fragmento = document.createDocumentFragment();
        sedesFiltradas.forEach((sede, indice) => {
            fragmento.appendChild(construirTarjetaSede(sede, indice));
        });
        elementos.listaSedes.appendChild(fragmento);
    };

    // Cambia entre las pestañas internas del modal de sede (ubicación / horarios).
    const seleccionarPestanaModal = (pestana) => {
        const esUbicacion = pestana === 'ubicacion';

        if (elementos.tabBtnUbicacion) {
            elementos.tabBtnUbicacion.classList.toggle('activa', esUbicacion);
            elementos.tabBtnUbicacion.setAttribute('aria-selected', String(esUbicacion));
        }
        if (elementos.tabBtnHorarios) {
            elementos.tabBtnHorarios.classList.toggle('activa', !esUbicacion);
            elementos.tabBtnHorarios.setAttribute('aria-selected', String(!esUbicacion));
        }

        if (elementos.panelUbicacion) {
            elementos.panelUbicacion.classList.toggle('activa', esUbicacion);
            elementos.panelUbicacion.hidden = !esUbicacion;
        }
        if (elementos.panelHorarios) {
            elementos.panelHorarios.classList.toggle('activa', !esUbicacion);
            elementos.panelHorarios.hidden = esUbicacion;
        }
    };

    // Abre la ventana modal con la información de ubicación y horarios de una sede.
    const abrirModalSede = (sedeId, pestanaInicial = 'ubicacion') => {
        const sede = SEDES_OFICIALES.find((item) => item.id === sedeId);
        if (!sede || !elementos.modalSede) return;

        estado.sedeModalId = sede.id;
        const estadoApertura = obtenerEstadoApertura(sede);

        if (elementos.modalTitulo) elementos.modalTitulo.textContent = sede.nombre;
        if (elementos.modalInsignia) elementos.modalInsignia.hidden = !sede.esPrincipal;
        if (elementos.modalEstado) {
            elementos.modalEstado.textContent = estadoApertura.texto;
            elementos.modalEstado.className = `estado-apertura ${estadoApertura.clase}`;
        }
        if (elementos.modalDireccion) elementos.modalDireccion.textContent = sede.direccion;
        if (elementos.modalReferencia) elementos.modalReferencia.textContent = sede.referenciaLlegada;
        if (elementos.modalHorarioResumen) {
            elementos.modalHorarioResumen.textContent = `Horario general de atención: ${sede.horarioTexto}.`;
        }

        if (elementos.modalMapa) {
            elementos.modalMapa.src = construirUrlMapaEmbebido(sede.coordenadas);
            elementos.modalMapa.title = `Mapa de ubicación de ${sede.nombre}`;
        }

        if (elementos.modalTablaHorarios) {
            elementos.modalTablaHorarios.innerHTML = '';
            sede.horariosDetalle.forEach((fila) => {
                const tr = crearElemento('tr');
                tr.appendChild(crearElemento('td', { texto: fila.disciplina }));
                tr.appendChild(crearElemento('td', { texto: fila.dias }));
                tr.appendChild(crearElemento('td', { texto: fila.horario }));
                tr.appendChild(crearElemento('td', { texto: fila.nivel }));
                elementos.modalTablaHorarios.appendChild(tr);
            });
        }

        if (elementos.modalBtnGoogleMaps) {
            elementos.modalBtnGoogleMaps.href = construirUrlGoogleMaps(sede);
        }
        if (elementos.modalBtnWhatsapp) {
            const mensajeWa = encodeURIComponent(`Hola, quiero información para entrenar en la ${sede.nombre} de la Liga de MMA de Boyacá.`);
            elementos.modalBtnWhatsapp.href = `https://wa.me/${sede.whatsapp}?text=${mensajeWa}`;
        }
        if (elementos.modalBtnLlamar) {
            elementos.modalBtnLlamar.href = `tel:${sede.telefonoEnlace}`;
        }

        seleccionarPestanaModal(pestanaInicial);
        elementos.modalSede.classList.add('activa');
        document.body.style.overflow = 'hidden';
    };

    // Cierra la ventana modal de detalle de sede.
    const cerrarModalSede = () => {
        if (!elementos.modalSede) return;
        elementos.modalSede.classList.remove('activa');
        document.body.style.overflow = '';
    };

    // Eventos del modal y controles generales
    if (elementos.cerrarModalSede) {
        elementos.cerrarModalSede.addEventListener('click', cerrarModalSede);
    }

    if (elementos.modalSede) {
        elementos.modalSede.addEventListener('click', (evento) => {
            const tarjeta = elementos.modalSede.querySelector('.modal-sede-tarjeta');
            if (tarjeta && !tarjeta.contains(evento.target)) {
                cerrarModalSede();
            }
        });
    }

    if (elementos.tabBtnUbicacion) {
        elementos.tabBtnUbicacion.addEventListener('click', () => seleccionarPestanaModal('ubicacion'));
    }
    if (elementos.tabBtnHorarios) {
        elementos.tabBtnHorarios.addEventListener('click', () => seleccionarPestanaModal('horarios'));
    }

    if (elementos.modalCopiarDireccion) {
        elementos.modalCopiarDireccion.addEventListener('click', () => {
            const sedeActual = SEDES_OFICIALES.find((item) => item.id === estado.sedeModalId);
            if (sedeActual) {
                copiarTexto(sedeActual.direccion, `Dirección de ${sedeActual.nombre} copiada`);
            }
        });
    }

    if (elementos.botonLimpiarFiltros) {
        elementos.botonLimpiarFiltros.addEventListener('click', () => {
            estado.ciudadActiva = 'todas';
            estado.actividadActiva = 'todas';
            if (elementos.selectorActividad) {
                elementos.selectorActividad.value = 'todas';
            }
            actualizarEstadoBotonesCiudad();
            renderizarSedes();
        });
    }

    document.addEventListener('keydown', (evento) => {
        if (evento.key === 'Escape' && elementos.modalSede?.classList.contains('activa')) {
            cerrarModalSede();
        }
    });

    // Inicialización automática del apartado de Sedes
    actualizarSubtituloBanner();
    inicializarControlesFiltro();
    renderizarSedes();
});
