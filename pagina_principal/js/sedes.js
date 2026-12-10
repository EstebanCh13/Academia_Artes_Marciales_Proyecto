// Módulo automatizado para el directorio de Academias de la Liga MMA Boyacá. Lee los datos desde js/datos-academias.js y enlaza cada tarjeta directamente con su página independiente.
document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const ACADEMIAS_OFICIALES = Array.isArray(window.ACADEMIAS_LIGA) ? window.ACADEMIAS_LIGA : [];

    // Referencias principales del DOM
    const elementos = {
        bannerSubtitulo: document.getElementById('bannerSubtituloSedes'),
        filtrosCiudad: document.getElementById('filtrosCiudad'),
        selectorActividad: document.getElementById('selectorActividad'),
        conteoSedes: document.getElementById('conteoSedes'),
        listaSedes: document.getElementById('listaSedes'),
        estadoVacio: document.getElementById('estadoVacioSedes'),
        botonLimpiarFiltros: document.getElementById('botonLimpiarFiltros'),
        toast: document.getElementById('toastNotificacion'),
        toastMensaje: document.getElementById('toastMensaje')
    };

    const estado = {
        ciudadActiva: 'todas',
        actividadActiva: 'todas'
    };

    // Función auxiliar segura para crear elementos HTML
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

    // Muestra una notificación breve al copiar la dirección
    const mostrarToast = (mensaje) => {
        if (!elementos.toast || !elementos.toastMensaje) return;
        elementos.toastMensaje.textContent = mensaje;
        elementos.toast.classList.add('visible');
        setTimeout(() => elementos.toast.classList.remove('visible'), 2500);
    };

    // Copia la dirección al portapapeles
    const copiarTexto = async (texto, mensajeOk) => {
        try {
            await navigator.clipboard.writeText(texto);
            mostrarToast(mensajeOk);
        } catch {
            mostrarToast(texto);
        }
    };

    // Determina si la academia está abierta según el día y hora actuales
    const obtenerEstadoApertura = (academia) => {
        const ahora = new Date();
        const dia = ahora.getDay();
        const hora = ahora.getHours();
        const abierta = academia.diasOperacion.includes(dia) && hora >= academia.horaApertura && hora < academia.horaCierre;
        return abierta
            ? { clase: 'abierta', texto: 'Abierta ahora' }
            : { clase: 'cerrada', texto: 'Cerrada ahora' };
    };

    // Construye los botones de filtro por ciudad
    const inicializarFiltrosCiudad = () => {
        if (!elementos.filtrosCiudad) return;
        elementos.filtrosCiudad.innerHTML = '';

        const ciudades = ['todas', ...new Set(ACADEMIAS_OFICIALES.map((a) => a.ciudad))];
        ciudades.forEach((ciudad) => {
            const etiqueta = ciudad === 'todas' ? 'Todas las ciudades' : ciudad;
            const boton = crearElemento('button', {
                clase: `filtro-ciudad-boton${estado.ciudadActiva === ciudad ? ' activo' : ''}`,
                texto: etiqueta,
                atributos: { type: 'button', 'data-ciudad': ciudad }
            });

            boton.addEventListener('click', () => {
                estado.ciudadActiva = ciudad;
                elementos.filtrosCiudad.querySelectorAll('.filtro-ciudad-boton').forEach((item) => {
                    item.classList.toggle('activo', item.getAttribute('data-ciudad') === estado.ciudadActiva);
                });
                renderizarAcademias();
            });

            elementos.filtrosCiudad.appendChild(boton);
        });
    };

    // Llena el selector de disciplinas desde todas las actividades registradas
    const inicializarSelectorActividad = () => {
        if (!elementos.selectorActividad) return;
        const actividades = [...new Set(ACADEMIAS_OFICIALES.flatMap((a) => a.actividades))].sort();
        actividades.forEach((act) => {
            elementos.selectorActividad.appendChild(crearElemento('option', { texto: act, atributos: { value: act } }));
        });

        elementos.selectorActividad.addEventListener('change', (e) => {
            estado.actividadActiva = e.target.value;
            renderizarAcademias();
        });
    };

    // Construye cada tarjeta de academia con enlace directo a su página independiente en la misma pestaña
    const construirTarjetaAcademia = (academia) => {
        const estadoApertura = obtenerEstadoApertura(academia);
        const tarjeta = crearElemento('article', { class: 'tarjeta-sede-directorio', clase: 'tarjeta-sede-directorio' });

        // Bloque visual izquierdo con espacio reservado para fotografía y logotipo
        const contImagen = crearElemento('div', { clase: 'sede-imagen-contenedor' });
        const respaldo = crearElemento('div', { clase: 'sede-imagen-respaldo' });
        respaldo.appendChild(crearElemento('i', { clase: `fas ${academia.iconoRespaldo}`, atributos: { 'aria-hidden': 'true' } }));
        respaldo.appendChild(crearElemento('span', { texto: academia.logo.textoTemporal }));
        contImagen.appendChild(respaldo);

        const etiquetaFoto = crearElemento('span', { clase: 'sede-etiqueta-foto' });
        etiquetaFoto.appendChild(crearElemento('i', { clase: 'fas fa-shield-halved', atributos: { 'aria-hidden': 'true' } }));
        etiquetaFoto.appendChild(document.createTextNode(academia.etiquetaFoto));
        contImagen.appendChild(etiquetaFoto);

        // Bloque informativo derecho
        const contInfo = crearElemento('div', { clase: 'sede-info' });
        const cabecera = crearElemento('div', { clase: 'sede-cabecera-info' });
        cabecera.appendChild(crearElemento('h2', { clase: 'sede-titulo', texto: `${academia.nombre} · ${academia.ciudad}` }));

        if (academia.esPrincipal) {
            cabecera.appendChild(crearElemento('span', { clase: 'sede-insignia-principal', texto: 'Sede principal' }));
        }

        cabecera.appendChild(crearElemento('span', {
            clase: `estado-apertura ${estadoApertura.clase}`,
            texto: estadoApertura.texto
        }));

        const listaDatos = crearElemento('ul', { clase: 'sede-datos-lista' });

        const itemDireccion = crearElemento('li', { clase: 'sede-dato-item' });
        itemDireccion.appendChild(crearElemento('i', { clase: 'fas fa-map-marker-alt icono-dato', atributos: { 'aria-hidden': 'true' } }));
        itemDireccion.appendChild(crearElemento('span', { texto: academia.direccion }));
        const btnCopiar = crearElemento('button', {
            clase: 'boton-copiar-mini',
            atributos: { type: 'button', 'aria-label': `Copiar dirección de ${academia.nombre}` }
        });
        btnCopiar.appendChild(crearElemento('i', { clase: 'far fa-copy', atributos: { 'aria-hidden': 'true' } }));
        btnCopiar.appendChild(document.createTextNode('Copiar'));
        btnCopiar.addEventListener('click', () => copiarTexto(academia.direccion, `Dirección de ${academia.nombre} copiada`));
        itemDireccion.appendChild(btnCopiar);

        const itemTelefono = crearElemento('li', { clase: 'sede-dato-item' });
        itemTelefono.appendChild(crearElemento('i', { clase: 'fas fa-phone icono-dato', atributos: { 'aria-hidden': 'true' } }));
        itemTelefono.appendChild(crearElemento('a', { texto: academia.telefono, atributos: { href: `tel:${academia.telefonoEnlace}` } }));

        const itemCorreo = crearElemento('li', { clase: 'sede-dato-item' });
        itemCorreo.appendChild(crearElemento('i', { clase: 'fas fa-envelope icono-dato', atributos: { 'aria-hidden': 'true' } }));
        itemCorreo.appendChild(crearElemento('a', { texto: academia.correo, atributos: { href: `mailto:${academia.correo}` } }));

        const itemHorario = crearElemento('li', { clase: 'sede-dato-item' });
        itemHorario.appendChild(crearElemento('i', { clase: 'far fa-clock icono-dato', atributos: { 'aria-hidden': 'true' } }));
        itemHorario.appendChild(crearElemento('span', { texto: academia.horarioTexto }));

        listaDatos.append(itemDireccion, itemTelefono, itemCorreo, itemHorario);

        // Pills interactivas de disciplinas
        const bloqueActividades = crearElemento('div', { clase: 'sede-actividades-bloque' });
        bloqueActividades.appendChild(crearElemento('span', { clase: 'sede-actividades-titulo', texto: 'Disciplinas disponibles' }));
        const listaPills = crearElemento('div', { clase: 'sede-actividades-lista' });

        academia.actividades.forEach((actividad) => {
            const estaResaltada = estado.actividadActiva === actividad;
            const pill = crearElemento('button', {
                clase: `actividad-pill${estaResaltada ? ' resaltada' : ''}`,
                texto: actividad,
                atributos: { type: 'button' }
            });
            pill.addEventListener('click', () => {
                estado.actividadActiva = estaResaltada ? 'todas' : actividad;
                if (elementos.selectorActividad) elementos.selectorActividad.value = estado.actividadActiva;
                renderizarAcademias();
            });
            listaPills.appendChild(pill);
        });
        bloqueActividades.appendChild(listaPills);

        // Botones de navegación directa en la misma pestaña hacia la página independiente de cada academia
        const contAcciones = crearElemento('div', { clase: 'sede-acciones' });

        const btnVisitar = crearElemento('a', {
            clase: 'boton-como-llegar',
            atributos: { href: academia.urlDesdeHtml }
        });
        btnVisitar.appendChild(document.createTextNode(`Visitar ${academia.nombre} `));
        btnVisitar.appendChild(crearElemento('i', { clase: 'fas fa-arrow-right', atributos: { 'aria-hidden': 'true' } }));

        const btnHorarios = crearElemento('a', {
            clase: 'boton-horarios-secundario',
            atributos: { href: `${academia.urlDesdeHtml}#horarios` }
        });
        btnHorarios.appendChild(crearElemento('i', { clase: 'far fa-calendar-alt', atributos: { 'aria-hidden': 'true' } }));
        btnHorarios.appendChild(document.createTextNode('Ver horarios'));

        contAcciones.append(btnVisitar, btnHorarios);

        contInfo.append(cabecera, listaDatos, bloqueActividades, contAcciones);
        tarjeta.append(contImagen, contInfo);
        return tarjeta;
    };

    // Filtra y renderiza las academias visibles en pantalla
    const renderizarAcademias = () => {
        if (!elementos.listaSedes) return;

        const filtradas = ACADEMIAS_OFICIALES.filter((academia) => {
            const coincideCiudad = estado.ciudadActiva === 'todas' || academia.ciudad === estado.ciudadActiva;
            const coincideActividad = estado.actividadActiva === 'todas' || academia.actividades.includes(estado.actividadActiva);
            return coincideCiudad && coincideActividad;
        });

        elementos.listaSedes.innerHTML = '';

        if (elementos.conteoSedes) {
            elementos.conteoSedes.textContent = `Mostrando ${filtradas.length} de ${ACADEMIAS_OFICIALES.length} academias`;
        }

        if (filtradas.length === 0) {
            if (elementos.estadoVacio) elementos.estadoVacio.hidden = false;
            return;
        }

        if (elementos.estadoVacio) elementos.estadoVacio.hidden = true;
        const fragmento = document.createDocumentFragment();
        filtradas.forEach((academia) => fragmento.appendChild(construirTarjetaAcademia(academia)));
        elementos.listaSedes.appendChild(fragmento);
    };

    if (elementos.botonLimpiarFiltros) {
        elementos.botonLimpiarFiltros.addEventListener('click', () => {
            estado.ciudadActiva = 'todas';
            estado.actividadActiva = 'todas';
            if (elementos.selectorActividad) elementos.selectorActividad.value = 'todas';
            inicializarFiltrosCiudad();
            renderizarAcademias();
        });
    }

    inicializarFiltrosCiudad();
    inicializarSelectorActividad();
    renderizarAcademias();
});
