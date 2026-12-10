// Espera a que toda la estructura HTML esté lista antes de cargar la información del evento
document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // Obtiene el catálogo completo desde js/eventos-datos.js
    const catalogoEventos = Array.isArray(window.TODOS_LOS_EVENTOS_LIGA) ? window.TODOS_LOS_EVENTOS_LIGA : [];

    // Referencias a los elementos HTML donde se pinta la información del evento seleccionado
    const elementos = {
        migaActual: document.getElementById('migaEventoActual'),
        insigniaBanner: document.getElementById('eventoInsigniaBanner'),
        tituloBanner: document.getElementById('eventoTituloPrincipal'),
        subtituloBanner: document.getElementById('eventoSubtituloBanner'),
        metaBanner: document.getElementById('eventoMetaBanner'),
        resumenAmplio: document.getElementById('eventoResumenAmplio'),
        categoriasLista: document.getElementById('eventoCategoriasLista'),
        cronogramaLista: document.getElementById('eventoCronogramaLista'),
        reglamentoLista: document.getElementById('eventoReglamentoLista'),
        fichaDatosLista: document.getElementById('fichaDatosEvento'),
        botonWhatsapp: document.getElementById('botonEventoWhatsapp'),
        cuadriculaOtros: document.getElementById('cuadriculaOtrosEventos')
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

    // Busca el evento por el parámetro ?id= en la URL; si no existe, muestra el evento destacado
    const obtenerEventoActual = () => {
        if (catalogoEventos.length === 0) return null;
        const parametros = new URLSearchParams(window.location.search);
        const idBuscado = parametros.get('id');
        return catalogoEventos.find((item) => item.id === idBuscado) || catalogoEventos[0];
    };

    // Dibuja toda la información completa del evento seleccionado en la página
    const renderizarEvento = (evento) => {
        if (!evento) return;

        // Actualiza el título de la pestaña del navegador
        document.title = `${evento.titulo} | Liga MMA Boyacá`;

        if (elementos.migaActual) elementos.migaActual.textContent = evento.titulo.toUpperCase();
        if (elementos.insigniaBanner) elementos.insigniaBanner.textContent = evento.estadoTexto || evento.insignia || evento.tipoEtiqueta;
        if (elementos.tituloBanner) elementos.tituloBanner.textContent = evento.titulo;
        if (elementos.subtituloBanner) elementos.subtituloBanner.textContent = evento.descripcion;

        // Pinta las pastillas rápidas de fecha, hora y lugar en el banner superior
        if (elementos.metaBanner) {
            elementos.metaBanner.innerHTML = '';
            const itemsMeta = [
                { icono: 'fa-calendar-alt', texto: evento.fechaTexto || evento.fechaLugar || 'Por confirmar' },
                { icono: 'fa-clock', texto: evento.horaTexto || 'Horario oficial' },
                { icono: 'fa-map-marker-alt', texto: evento.lugar || 'Boyacá, Colombia' }
            ];

            itemsMeta.forEach((meta) => {
                const pill = crearElemento('span', { clase: 'meta-pill-banner' });
                pill.appendChild(crearElemento('i', { clase: `fas ${meta.icono}`, atributos: { 'aria-hidden': 'true' } }));
                pill.appendChild(document.createTextNode(meta.texto));
                elementos.metaBanner.appendChild(pill);
            });
        }

        // Pinta la descripción ampliada del evento
        if (elementos.resumenAmplio) {
            elementos.resumenAmplio.textContent = evento.resumenAmplio || evento.descripcion;
        }

        // Pinta las categorías o divisiones habilitadas
        if (elementos.categoriasLista) {
            elementos.categoriasLista.innerHTML = '';
            const categorias = evento.categorias || evento.etiquetas || ['Categoría Única'];
            categorias.forEach((categoria) => {
                elementos.categoriasLista.appendChild(crearElemento('span', {
                    clase: 'categoria-pill-detalle',
                    texto: categoria
                }));
            });
        }

        // Pinta el cronograma horario oficial del evento
        if (elementos.cronogramaLista) {
            elementos.cronogramaLista.innerHTML = '';
            const cronograma = evento.cronograma || [];
            cronograma.forEach((paso) => {
                const fila = crearElemento('div', { clase: 'cronograma-fila' });
                fila.appendChild(crearElemento('span', { clase: 'cronograma-hora', texto: paso.hora }));
                fila.appendChild(crearElemento('span', { clase: 'cronograma-actividad', texto: paso.actividad }));
                elementos.cronogramaLista.appendChild(fila);
            });
        }

        // Pinta los requisitos y aspectos clave del reglamento
        if (elementos.reglamentoLista) {
            elementos.reglamentoLista.innerHTML = '';
            const puntos = evento.puntosModal || evento.puntos || [];
            puntos.forEach((punto) => {
                const li = crearElemento('li');
                li.appendChild(crearElemento('i', { clase: 'fas fa-check-circle', atributos: { 'aria-hidden': 'true' } }));
                li.appendChild(document.createTextNode(punto));
                elementos.reglamentoLista.appendChild(li);
            });
        }

        // Pinta la ficha técnica en la columna derecha
        if (elementos.fichaDatosLista) {
            elementos.fichaDatosLista.innerHTML = '';
            const datos = evento.datosModal || evento.datos || [];
            datos.forEach((dato) => {
                const caja = crearElemento('div', { clase: 'ficha-dato-caja' });
                caja.appendChild(crearElemento('span', { clase: 'ficha-dato-etiqueta', texto: dato.etiqueta }));
                caja.appendChild(crearElemento('span', { clase: 'ficha-dato-valor', texto: dato.valor }));
                elementos.fichaDatosLista.appendChild(caja);
            });
        }

        // Actualiza el enlace directo de WhatsApp con el nombre exacto del evento
        if (elementos.botonWhatsapp) {
            const mensaje = encodeURIComponent(`Hola, quiero información e inscripción para "${evento.titulo}" de la Liga de MMA de Boyacá.`);
            elementos.botonWhatsapp.href = `https://wa.me/573104567890?text=${mensaje}`;
        }
    };

    // Renderiza hasta 3 eventos adicionales para seguir explorando el calendario
    const renderizarOtrosEventos = (eventoActual) => {
        if (!elementos.cuadriculaOtros || !eventoActual) return;
        elementos.cuadriculaOtros.innerHTML = '';

        const otros = catalogoEventos.filter((item) => item.id !== eventoActual.id).slice(0, 3);
        const fragmento = document.createDocumentFragment();

        otros.forEach((item) => {
            const tarjeta = crearElemento('article', { clase: 'tarjeta-evento-relacionado' });
            const cuerpo = crearElemento('div');
            cuerpo.appendChild(crearElemento('span', {
                clase: 'relacionado-etiqueta',
                texto: item.estadoTexto || item.tipoEtiqueta || 'Evento Oficial'
            }));
            cuerpo.appendChild(crearElemento('h3', { clase: 'relacionado-titulo', texto: item.titulo }));
            cuerpo.appendChild(crearElemento('p', { clase: 'relacionado-desc', texto: item.descripcion }));

            const enlace = crearElemento('a', {
                clase: 'enlace-flecha',
                atributos: { href: `evento.html?id=${encodeURIComponent(item.id)}` }
            });
            enlace.appendChild(document.createTextNode('Ver evento completo '));
            enlace.appendChild(crearElemento('i', { clase: 'fas fa-arrow-right', atributos: { 'aria-hidden': 'true' } }));

            tarjeta.append(cuerpo, enlace);
            fragmento.appendChild(tarjeta);
        });

        elementos.cuadriculaOtros.appendChild(fragmento);
    };

    // Inicializa la página cargando el evento correspondiente a la URL
    const eventoActual = obtenerEventoActual();
    renderizarEvento(eventoActual);
    renderizarOtrosEventos(eventoActual);
});
