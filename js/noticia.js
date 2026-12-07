// Espera a que toda la estructura HTML esté lista para cargar el artículo seleccionado
document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const NOTICIAS = window.NOTICIAS_LIGA || [];

    // Referencias principales del DOM editorial
    const elementos = {
        barraProgreso: document.getElementById('barraProgresoLectura'),
        migaCategoria: document.getElementById('articuloMigaCategoria'),
        categoria: document.getElementById('articuloCategoria'),
        titulo: document.getElementById('articuloTitulo'),
        resumen: document.getElementById('articuloResumen'),
        fecha: document.getElementById('articuloFecha'),
        autor: document.getElementById('articuloAutor'),
        lectura: document.getElementById('articuloLectura'),
        visualMarcador: document.getElementById('articuloVisualMarcador'),
        visualIcono: document.getElementById('articuloVisualIcono'),
        pieVisual: document.getElementById('articuloPieVisual'),
        parrafos: document.getElementById('articuloParrafos'),
        cita: document.getElementById('articuloCita'),
        puntos: document.getElementById('articuloPuntos'),
        enlaceAnterior: document.getElementById('enlaceNoticiaAnterior'),
        tituloAnterior: document.getElementById('tituloNoticiaAnterior'),
        enlaceSiguiente: document.getElementById('enlaceNoticiaSiguiente'),
        tituloSiguiente: document.getElementById('tituloNoticiaSiguiente'),
        lateralCategoria: document.getElementById('lateralCategoria'),
        lateralFecha: document.getElementById('lateralFecha'),
        lateralSede: document.getElementById('lateralSede'),
        lateralAutor: document.getElementById('lateralAutor'),
        lateralEnlace: document.getElementById('lateralEnlaceRelacionado'),
        botonCopiar: document.getElementById('botonCopiarEnlace'),
        cuadriculaRelacionadas: document.getElementById('cuadriculaRelacionadas'),
        toast: document.getElementById('toastNoticia'),
        toastMensaje: document.getElementById('toastNoticiaMensaje')
    };

    let temporizadorToast = null;

    // Crea un nodo HTML seguro con clase, texto y atributos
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

    // Obtiene el identificador de la noticia desde la URL o usa la primera disponible
    const obtenerNoticiaActual = () => {
        const params = new URLSearchParams(window.location.search);
        const idBuscado = params.get('id');
        const indice = NOTICIAS.findIndex((item) => item.id === idBuscado);
        return {
            indice: indice >= 0 ? indice : 0,
            noticia: indice >= 0 ? NOTICIAS[indice] : NOTICIAS[0]
        };
    };

    // Muestra aviso temporal en pantalla al copiar el enlace
    const mostrarToast = (mensaje) => {
        if (!elementos.toast || !elementos.toastMensaje) return;
        elementos.toastMensaje.textContent = mensaje;
        elementos.toast.classList.add('visible');

        if (temporizadorToast) clearTimeout(temporizadorToast);
        temporizadorToast = setTimeout(() => {
            elementos.toast.classList.remove('visible');
        }, 2500);
    };

    // Renderiza todo el contenido editorial del artículo actual
    const renderizarArticulo = () => {
        const { indice, noticia } = obtenerNoticiaActual();
        if (!noticia) return;

        document.title = `${noticia.titulo} | Liga MMA Boyacá - Colombia`;

        if (elementos.migaCategoria) elementos.migaCategoria.textContent = noticia.categoria.toUpperCase();
        if (elementos.categoria) {
            elementos.categoria.textContent = noticia.categoria;
            elementos.categoria.className = `articulo-categoria-pill ${noticia.categoriaClase}`;
        }

        if (elementos.titulo) elementos.titulo.textContent = noticia.titulo;
        if (elementos.resumen) elementos.resumen.textContent = noticia.resumen;
        if (elementos.fecha) elementos.fecha.textContent = noticia.fecha;
        if (elementos.autor) elementos.autor.textContent = noticia.autor;
        if (elementos.lectura) elementos.lectura.textContent = noticia.lectura;

        if (elementos.visualMarcador) {
            elementos.visualMarcador.className = `imagen-marcador ${noticia.estiloVisual}`;
        }
        if (elementos.visualIcono) {
            elementos.visualIcono.className = `fas ${noticia.icono}`;
        }
        if (elementos.pieVisual) {
            elementos.pieVisual.textContent = noticia.pieVisual;
        }

        if (elementos.parrafos) {
            elementos.parrafos.innerHTML = '';
            noticia.parrafos.forEach((texto) => {
                elementos.parrafos.appendChild(crearElemento('p', { texto }));
            });
        }

        if (elementos.cita) elementos.cita.textContent = noticia.cita;

        if (elementos.puntos) {
            elementos.puntos.innerHTML = '';
            noticia.puntosClave.forEach((punto) => {
                const li = crearElemento('li');
                li.appendChild(crearElemento('i', { clase: 'fas fa-check-circle', atributos: { 'aria-hidden': 'true' } }));
                li.appendChild(document.createTextNode(punto));
                elementos.puntos.appendChild(li);
            });
        }

        // Datos laterales
        if (elementos.lateralCategoria) elementos.lateralCategoria.textContent = noticia.categoria;
        if (elementos.lateralFecha) elementos.lateralFecha.textContent = noticia.fecha;
        if (elementos.lateralSede) elementos.lateralSede.textContent = noticia.sede;
        if (elementos.lateralAutor) elementos.lateralAutor.textContent = noticia.autor;

        if (elementos.lateralEnlace && noticia.enlaceRelacionado) {
            elementos.lateralEnlace.href = noticia.enlaceRelacionado.url;
            elementos.lateralEnlace.textContent = '';
            elementos.lateralEnlace.appendChild(document.createTextNode(`${noticia.enlaceRelacionado.texto} `));
            elementos.lateralEnlace.appendChild(crearElemento('i', { clase: 'fas fa-arrow-right', atributos: { 'aria-hidden': 'true' } }));
        }

        // Navegación anterior / siguiente circular dentro del catálogo
        if (NOTICIAS.length > 1) {
            const indiceAnt = (indice - 1 + NOTICIAS.length) % NOTICIAS.length;
            const indiceSig = (indice + 1) % NOTICIAS.length;
            const anterior = NOTICIAS[indiceAnt];
            const siguiente = NOTICIAS[indiceSig];

            if (elementos.enlaceAnterior) elementos.enlaceAnterior.href = `noticia.html?id=${encodeURIComponent(anterior.id)}`;
            if (elementos.tituloAnterior) elementos.tituloAnterior.textContent = anterior.titulo;
            if (elementos.enlaceSiguiente) elementos.enlaceSiguiente.href = `noticia.html?id=${encodeURIComponent(siguiente.id)}`;
            if (elementos.tituloSiguiente) elementos.tituloSiguiente.textContent = siguiente.titulo;
        }

        renderizarRelacionadas(noticia);
    };

    // Selecciona y dibuja 3 noticias relacionadas priorizando la misma categoría
    const renderizarRelacionadas = (noticiaActual) => {
        if (!elementos.cuadriculaRelacionadas) return;
        elementos.cuadriculaRelacionadas.innerHTML = '';

        const otras = NOTICIAS.filter((item) => item.id !== noticiaActual.id);
        const mismaCategoria = otras.filter((item) => item.categoriaClase === noticiaActual.categoriaClase);
        const resto = otras.filter((item) => item.categoriaClase !== noticiaActual.categoriaClase);
        const seleccionadas = [...mismaCategoria, ...resto].slice(0, 3);

        const fragmento = document.createDocumentFragment();
        seleccionadas.forEach((rel) => {
            const tarjeta = crearElemento('article', { class: 'tarjeta-relacionada' });

            const visual = crearElemento('div', { clase: 'relacionada-visual' });
            const marcador = crearElemento('div', { clase: `imagen-marcador ${rel.estiloVisual}` });
            marcador.appendChild(crearElemento('i', { clase: `fas ${rel.icono}`, atributos: { 'aria-hidden': 'true' } }));
            const pill = crearElemento('span', {
                clase: `relacionada-pill ${rel.categoriaClase}`,
                texto: rel.categoria
            });
            visual.append(marcador, pill);

            const cuerpo = crearElemento('div', { clase: 'relacionada-cuerpo' });
            cuerpo.appendChild(crearElemento('span', { class: 'relacionada-fecha', texto: rel.fecha }));
            cuerpo.appendChild(crearElemento('h3', { class: 'relacionada-titulo', texto: rel.titulo }));
            cuerpo.appendChild(crearElemento('p', { class: 'relacionada-resumen', texto: rel.resumen }));

            const enlace = crearElemento('a', {
                clase: 'enlace-flecha',
                atributos: { href: `noticia.html?id=${encodeURIComponent(rel.id)}` }
            });
            enlace.appendChild(document.createTextNode('Leer más '));
            enlace.appendChild(crearElemento('i', { clase: 'fas fa-arrow-right', atributos: { 'aria-hidden': 'true' } }));

            cuerpo.appendChild(enlace);
            tarjeta.append(visual, cuerpo);
            fragmento.appendChild(tarjeta);
        });

        elementos.cuadriculaRelacionadas.appendChild(fragmento);
    };

    // Actualiza la barra superior según el desplazamiento del lector
    const actualizarProgresoLectura = () => {
        if (!elementos.barraProgreso) return;
        const scrollTop = window.scrollY;
        const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
        const porcentaje = alturaTotal > 0 ? Math.min(100, Math.max(0, (scrollTop / alturaTotal) * 100)) : 0;
        elementos.barraProgreso.style.width = `${porcentaje}%`;
    };

    // Copia la URL actual del artículo al portapapeles
    if (elementos.botonCopiar) {
        elementos.botonCopiar.addEventListener('click', async () => {
            const urlActual = window.location.href;
            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(urlActual);
                } else {
                    const area = document.createElement('textarea');
                    area.value = urlActual;
                    area.style.position = 'fixed';
                    area.style.opacity = '0';
                    document.body.appendChild(area);
                    area.select();
                    document.execCommand('copy');
                    area.remove();
                }
                mostrarToast('Enlace del artículo copiado');
            } catch {
                mostrarToast('No fue posible copiar el enlace');
            }
        });
    }

    window.addEventListener('scroll', actualizarProgresoLectura);

    // Inicialización del apartado editorial de lectura
    renderizarArticulo();
    actualizarProgresoLectura();
});
