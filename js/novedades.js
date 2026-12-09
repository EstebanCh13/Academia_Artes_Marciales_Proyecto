// Espera a que toda la estructura HTML esté lista antes de ejecutar la lógica de Novedades
document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const NOTICIAS = window.NOTICIAS_LIGA || [];
    const ANUNCIOS = window.ANUNCIOS_LIGA || [];
    const NOTICIAS_POR_PAGINA = 6;

    // Referencias principales del DOM
    const elementos = {
        destacadaCaja: document.getElementById('noticiaDestacadaCaja'),
        listaAnuncios: document.getElementById('listaAnuncios'),
        filtrosCategoria: document.getElementById('filtrosCategoria'),
        buscador: document.getElementById('buscadorNoticias'),
        conteo: document.getElementById('conteoNoticias'),
        cuadricula: document.getElementById('cuadriculaNoticias'),
        estadoVacio: document.getElementById('estadoVacioNoticias'),
        botonLimpiar: document.getElementById('botonLimpiarNoticias'),
        paginacion: document.getElementById('paginacionNoticias')
    };

    const estado = {
        categoriaActiva: 'todas',
        textoBusqueda: '',
        paginaActual: 1
    };

    // Crea un elemento HTML con clase, texto y atributos de manera segura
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

    // Normaliza texto para comparar búsquedas sin tildes ni distinción de mayúsculas
    const normalizarTexto = (texto) =>
        String(texto || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');

    // Construye la URL hacia el apartado completo de lectura sin usar ventanas modales
    const urlNoticia = (id) => `noticia.html?id=${encodeURIComponent(id)}`;

    // Renderiza la tarjeta principal de noticia destacada
    const renderizarDestacada = () => {
        if (!elementos.destacadaCaja) return;
        const destacada = NOTICIAS.find((item) => item.destacada) || NOTICIAS[0];
        if (!destacada) return;

        elementos.destacadaCaja.innerHTML = '';

        const marcaAgua = crearElemento('i', {
            clase: `fas ${destacada.icono} destacada-marca-agua`,
            atributos: { 'aria-hidden': 'true' }
        });
        const etiqueta = crearElemento('span', { clase: 'etiqueta-destacada', texto: 'Destacada' });
        const titulo = crearElemento('h2', { clase: 'destacada-titulo', texto: destacada.titulo });
        const resumen = crearElemento('p', { clase: 'destacada-resumen', texto: destacada.resumen });
        const enlace = crearElemento('a', {
            clase: 'enlace-leer-destacada',
            atributos: { href: urlNoticia(destacada.id) }
        });
        enlace.appendChild(document.createTextNode('Leer noticia '));
        enlace.appendChild(crearElemento('i', { clase: 'fas fa-arrow-right', atributos: { 'aria-hidden': 'true' } }));

        elementos.destacadaCaja.append(marcaAgua, etiqueta, titulo, resumen, enlace);
    };

    // Renderiza la lista de anuncios oficiales de la columna derecha
    const renderizarAnuncios = () => {
        if (!elementos.listaAnuncios) return;
        elementos.listaAnuncios.innerHTML = '';

        const fragmento = document.createDocumentFragment();
        ANUNCIOS.forEach((anuncio) => {
            const enlace = crearElemento('a', {
                clase: `anuncio-item ${anuncio.color}`,
                atributos: { href: urlNoticia(anuncio.noticiaId) }
            });
            enlace.appendChild(crearElemento('span', { clase: 'anuncio-fecha', texto: anuncio.fecha }));
            enlace.appendChild(crearElemento('span', { clase: 'anuncio-titulo', texto: anuncio.titulo }));
            fragmento.appendChild(enlace);
        });

        elementos.listaAnuncios.appendChild(fragmento);
    };

    // Construye los filtros de categoría a partir del catálogo
    const inicializarFiltros = () => {
        if (!elementos.filtrosCategoria) return;
        elementos.filtrosCategoria.innerHTML = '';

        const categorias = [
            { id: 'todas', etiqueta: 'Todas' },
            { id: 'institucional', etiqueta: 'Institucional' },
            { id: 'deportivo', etiqueta: 'Deportivo' },
            { id: 'anuncio', etiqueta: 'Anuncio' }
        ];

        categorias.forEach((cat) => {
            const boton = crearElemento('button', {
                clase: `filtro-categoria-boton${estado.categoriaActiva === cat.id ? ' activo' : ''}`,
                texto: cat.etiqueta,
                atributos: {
                    type: 'button',
                    role: 'tab',
                    'data-categoria': cat.id,
                    'aria-selected': String(estado.categoriaActiva === cat.id)
                }
            });

            boton.addEventListener('click', () => {
                estado.categoriaActiva = cat.id;
                estado.paginaActual = 1;
                actualizarEstadoBotonesFiltro();
                renderizarNoticias();
            });

            elementos.filtrosCategoria.appendChild(boton);
        });
    };

    const actualizarEstadoBotonesFiltro = () => {
        if (!elementos.filtrosCategoria) return;
        elementos.filtrosCategoria.querySelectorAll('.filtro-categoria-boton').forEach((boton) => {
            const activo = boton.getAttribute('data-categoria') === estado.categoriaActiva;
            boton.classList.toggle('activo', activo);
            boton.setAttribute('aria-selected', String(activo));
        });
    };

    // Construye una tarjeta individual de la cuadrícula de Actualidad
    const construirTarjetaNoticia = (noticia) => {
        const tarjeta = crearElemento('article', { clase: 'tarjeta-noticia-item' });

        const visual = crearElemento('div', { clase: 'noticia-visual-cabecera' });
        const marcador = crearElemento('div', { clase: `imagen-marcador ${noticia.estiloVisual}` });
        marcador.appendChild(crearElemento('i', { clase: `fas ${noticia.icono}`, atributos: { 'aria-hidden': 'true' } }));

        const pill = crearElemento('span', {
            clase: `noticia-pill-categoria ${noticia.categoriaClase}`,
            texto: noticia.categoria
        });

        visual.append(marcador, pill);

        const cuerpo = crearElemento('div', { clase: 'noticia-cuerpo' });
        const fechaLinea = crearElemento('div', { clase: 'noticia-fecha-linea' });
        fechaLinea.appendChild(crearElemento('i', { clase: 'far fa-calendar', atributos: { 'aria-hidden': 'true' } }));
        fechaLinea.appendChild(document.createTextNode(noticia.fecha));

        const titulo = crearElemento('h3', { clase: 'noticia-titulo-tarjeta', texto: noticia.titulo });
        const resumen = crearElemento('p', { clase: 'noticia-resumen-tarjeta', texto: noticia.resumen });

        const enlace = crearElemento('a', {
            clase: 'enlace-flecha',
            atributos: { href: urlNoticia(noticia.id) }
        });
        enlace.appendChild(document.createTextNode('Leer más '));
        enlace.appendChild(crearElemento('i', { clase: 'fas fa-arrow-right', atributos: { 'aria-hidden': 'true' } }));

        cuerpo.append(fechaLinea, titulo, resumen, enlace);
        tarjeta.append(visual, cuerpo);

        return tarjeta;
    };

    // Renderiza la paginación numérica según la cantidad de noticias filtradas
    const renderizarPaginacion = (totalNoticias) => {
        if (!elementos.paginacion) return;
        elementos.paginacion.innerHTML = '';

        const totalPaginas = Math.ceil(totalNoticias / NOTICIAS_POR_PAGINA);
        if (totalPaginas <= 1) return;

        for (let pagina = 1; pagina <= totalPaginas; pagina += 1) {
            const boton = crearElemento('button', {
                clase: `pagina-boton${estado.paginaActual === pagina ? ' activa' : ''}`,
                texto: String(pagina),
                atributos: {
                    type: 'button',
                    'aria-label': `Ir a página ${pagina}`,
                    'aria-current': estado.paginaActual === pagina ? 'page' : 'false'
                }
            });

            boton.addEventListener('click', () => {
                estado.paginaActual = pagina;
                renderizarNoticias();
                document.getElementById('tituloActualidadLiga')?.scrollIntoView({ behavior: 'smooth' });
            });

            elementos.paginacion.appendChild(boton);
        }
    };

    // Filtra, pagina y dibuja las noticias de la sección Actualidad de la Liga
    const renderizarNoticias = () => {
        if (!elementos.cuadricula) return;

        const listadoBase = NOTICIAS.filter((item) => !item.destacada);
        const consulta = normalizarTexto(estado.textoBusqueda.trim());

        const filtradas = listadoBase.filter((noticia) => {
            const coincideCategoria =
                estado.categoriaActiva === 'todas' || noticia.categoriaClase === estado.categoriaActiva;
            if (!coincideCategoria) return false;
            if (!consulta) return true;

            const texto = normalizarTexto([noticia.titulo, noticia.resumen, noticia.sede, noticia.categoria].join(' '));
            return texto.includes(consulta);
        });

        const totalPaginas = Math.max(1, Math.ceil(filtradas.length / NOTICIAS_POR_PAGINA));
        if (estado.paginaActual > totalPaginas) {
            estado.paginaActual = 1;
        }

        const inicio = (estado.paginaActual - 1) * NOTICIAS_POR_PAGINA;
        const visibles = filtradas.slice(inicio, inicio + NOTICIAS_POR_PAGINA);

        elementos.cuadricula.innerHTML = '';

        if (elementos.conteo) {
            elementos.conteo.textContent = `Mostrando ${visibles.length} de ${filtradas.length} noticias`;
        }

        if (filtradas.length === 0) {
            if (elementos.estadoVacio) elementos.estadoVacio.hidden = false;
            if (elementos.paginacion) elementos.paginacion.innerHTML = '';
            return;
        }

        if (elementos.estadoVacio) elementos.estadoVacio.hidden = true;

        const fragmento = document.createDocumentFragment();
        visibles.forEach((noticia) => {
            fragmento.appendChild(construirTarjetaNoticia(noticia));
        });
        elementos.cuadricula.appendChild(fragmento);

        renderizarPaginacion(filtradas.length);
    };

    // Eventos de búsqueda y reinicio de filtros
    if (elementos.buscador) {
        elementos.buscador.addEventListener('input', (evento) => {
            estado.textoBusqueda = evento.target.value;
            estado.paginaActual = 1;
            renderizarNoticias();
        });
    }

    if (elementos.botonLimpiar) {
        elementos.botonLimpiar.addEventListener('click', () => {
            estado.categoriaActiva = 'todas';
            estado.textoBusqueda = '';
            estado.paginaActual = 1;
            if (elementos.buscador) elementos.buscador.value = '';
            actualizarEstadoBotonesFiltro();
            renderizarNoticias();
        });
    }

    // Inicialización automática de Novedades
    renderizarDestacada();
    renderizarAnuncios();
    inicializarFiltros();
    renderizarNoticias();
});
