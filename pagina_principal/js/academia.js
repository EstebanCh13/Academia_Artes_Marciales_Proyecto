// Módulo centralizado que construye cada página independiente de academia leyendo js/datos-academias.js
document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const academiaId = document.body.getAttribute('data-academia');
    const academias = Array.isArray(window.ACADEMIAS_LIGA) ? window.ACADEMIAS_LIGA : [];
    const academia = academias.find((item) => item.id === academiaId);

    if (!academia) return;

    // Función auxiliar segura para crear elementos HTML sin concatenar cadenas de HTML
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

    // Aplica el logotipo reservado de la academia únicamente en su página independiente
    const actualizarLogoNavbar = () => {
        const logoContenedor = document.getElementById('logoAcademiaNav');
        if (!logoContenedor) return;

        logoContenedor.innerHTML = '';
        const caja = crearElemento('div', { clase: 'logo-reservado-caja' });
        const textoTemporal = crearElemento('span', {
            clase: 'logo-reservado-texto',
            texto: academia.logo.textoTemporal
        });

        // Intenta cargar el archivo de logo real si se agrega en el futuro y conserva el texto temporal como respaldo
        const imgLogo = crearElemento('img', {
            atributos: {
                src: academia.logo.archivoDesdeSede,
                alt: `Logotipo de ${academia.nombre}`
            }
        });
        imgLogo.addEventListener('load', () => {
            textoTemporal.remove();
            caja.appendChild(imgLogo);
        });
        caja.appendChild(textoTemporal);

        const textos = crearElemento('div', { clase: 'logo-texto' });
        textos.appendChild(crearElemento('span', { clase: 'logo-titulo', texto: academia.nombre }));
        textos.appendChild(crearElemento('span', { clase: 'logo-subtitulo', texto: academia.logo.subtitulo }));

        logoContenedor.append(caja, textos);
    };

    // Calcula si la academia está abierta según la hora y día actual
    const obtenerEstadoApertura = () => {
        const ahora = new Date();
        const dia = ahora.getDay();
        const hora = ahora.getHours();
        const abiertaHoy = academia.diasOperacion.includes(dia) && hora >= academia.horaApertura && hora < academia.horaCierre;
        return abiertaHoy
            ? { clase: 'abierta', texto: 'Abierta ahora' }
            : { clase: 'cerrada', texto: 'Cerrada en este horario' };
    };

    // Rellena los datos del banner superior y ruta de navegación
    const renderizarBanner = () => {
        document.title = `${academia.nombre} (${academia.ciudad}) | Liga MMA Boyacá`;

        const migaCiudad = document.getElementById('migaCiudad');
        const migaAcademia = document.getElementById('migaAcademia');
        const ciudadEtiqueta = document.getElementById('academiaCiudadEtiqueta');
        const titulo = document.getElementById('academiaTituloBanner');
        const eslogan = document.getElementById('academiaEslogan');
        const descripcion = document.getElementById('academiaDescripcionBanner');
        const fotoEtiqueta = document.getElementById('academiaFotoEtiqueta');

        if (migaCiudad) migaCiudad.textContent = academia.ciudad;
        if (migaAcademia) migaAcademia.textContent = academia.nombre;
        if (ciudadEtiqueta) ciudadEtiqueta.textContent = `${academia.ciudad} · ${academia.barrio}`;
        if (titulo) titulo.textContent = academia.nombre;
        if (eslogan) eslogan.textContent = academia.eslogan;
        if (descripcion) descripcion.textContent = academia.descripcionCorta;
        if (fotoEtiqueta) fotoEtiqueta.textContent = academia.etiquetaFoto;
    };

    // Renderiza historia, presentación, filosofía, valores, misión, visión y metodología
    const renderizarPresentacion = () => {
        const historia = document.getElementById('academiaHistoria');
        const presentacion = document.getElementById('academiaPresentacion');
        const filosofia = document.getElementById('academiaFilosofia');
        const valoresCont = document.getElementById('academiaValores');
        const mision = document.getElementById('academiaMision');
        const vision = document.getElementById('academiaVision');
        const metodologia = document.getElementById('academiaMetodologia');
        const objetivosLista = document.getElementById('academiaObjetivos');

        if (historia) historia.textContent = academia.historia;
        if (presentacion) presentacion.textContent = academia.presentacion;
        if (filosofia) filosofia.textContent = academia.filosofia;
        if (mision) mision.textContent = academia.mision;
        if (vision) vision.textContent = academia.vision;
        if (metodologia) metodologia.textContent = academia.metodologia;

        if (valoresCont) {
            valoresCont.innerHTML = '';
            academia.valores.forEach((valor) => {
                valoresCont.appendChild(crearElemento('span', { clase: 'valor-pill', texto: valor }));
            });
        }

        if (objetivosLista) {
            objetivosLista.innerHTML = '';
            academia.objetivos.forEach((objetivo) => {
                const li = crearElemento('li');
                li.appendChild(crearElemento('i', { clase: 'fas fa-check-circle', atributos: { 'aria-hidden': 'true' } }));
                li.appendChild(document.createTextNode(objetivo));
                objetivosLista.appendChild(li);
            });
        }
    };

    // Renderiza las tarjetas de disciplinas propias de la academia
    const renderizarDisciplinas = () => {
        const cuadricula = document.getElementById('academiaDisciplinas');
        if (!cuadricula) return;
        cuadricula.innerHTML = '';

        const fragmento = document.createDocumentFragment();
        academia.disciplinas.forEach((disc) => {
            const tarjeta = crearElemento('article', { clase: 'tarjeta-disciplina' });

            const foto = crearElemento('div', { clase: 'disciplina-foto' });
            foto.appendChild(crearElemento('i', { clase: `fas ${disc.icono}`, atributos: { 'aria-hidden': 'true' } }));
            foto.appendChild(crearElemento('span', { texto: disc.etiquetaFoto }));

            const cuerpo = crearElemento('div', { clase: 'disciplina-cuerpo' });
            cuerpo.appendChild(crearElemento('h3', { texto: disc.nombre }));
            cuerpo.appendChild(crearElemento('p', { texto: disc.descripcion }));

            const lista = crearElemento('ul', { clase: 'disciplina-beneficios' });
            disc.beneficios.forEach((ben) => {
                const li = crearElemento('li');
                li.appendChild(crearElemento('i', { clase: 'fas fa-check', atributos: { 'aria-hidden': 'true' } }));
                li.appendChild(document.createTextNode(ben));
                lista.appendChild(li);
            });

            cuerpo.appendChild(lista);
            tarjeta.append(foto, cuerpo);
            fragmento.appendChild(tarjeta);
        });

        cuadricula.appendChild(fragmento);
    };

    // Renderiza la tabla completa de horarios
    const renderizarHorarios = () => {
        const resumen = document.getElementById('academiaHorarioResumen');
        const estadoBadge = document.getElementById('academiaEstadoVivo');
        const cuerpoTabla = document.getElementById('academiaTablaHorarios');

        if (resumen) resumen.textContent = `Horario general: ${academia.horarioTexto}`;
        if (estadoBadge) {
            const estado = obtenerEstadoApertura();
            estadoBadge.className = `estado-en-vivo ${estado.clase}`;
            estadoBadge.textContent = estado.texto;
        }

        if (!cuerpoTabla) return;
        cuerpoTabla.innerHTML = '';

        const fragmento = document.createDocumentFragment();
        academia.horariosDetalle.forEach((fila) => {
            const tr = crearElemento('tr');
            tr.appendChild(crearElemento('td', { texto: fila.dias }));
            tr.appendChild(crearElemento('td', { texto: fila.horario }));
            tr.appendChild(crearElemento('td', { texto: fila.disciplina }));
            tr.appendChild(crearElemento('td', { texto: fila.categoria }));
            tr.appendChild(crearElemento('td', { texto: fila.edad }));
            tr.appendChild(crearElemento('td', { texto: fila.nivel }));
            tr.appendChild(crearElemento('td', { texto: fila.tipo }));
            fragmento.appendChild(tr);
        });

        cuerpoTabla.appendChild(fragmento);
    };

    // Renderiza el equipo de profesores leyendo directamente desde js/datos-academias.js
    const renderizarProfesores = () => {
        const cuadricula = document.getElementById('academiaProfesores');
        if (!cuadricula) return;
        cuadricula.innerHTML = '';

        const fragmento = document.createDocumentFragment();
        academia.profesores.forEach((prof) => {
            const tarjeta = crearElemento('article', { clase: 'tarjeta-profesor-academia' });

            const cabecera = crearElemento('div', { clase: 'profesor-cabecera-academia' });
            const avatar = crearElemento('div', { clase: 'profesor-avatar' });
            if (prof.foto) {
                avatar.appendChild(crearElemento('img', { atributos: { src: prof.foto, alt: prof.nombre } }));
            } else {
                avatar.appendChild(crearElemento('i', { clase: 'fas fa-user-tie', atributos: { 'aria-hidden': 'true' } }));
            }

            const datosCab = crearElemento('div');
            datosCab.appendChild(crearElemento('span', { clase: 'profesor-cargo', texto: prof.cargo }));
            datosCab.appendChild(crearElemento('h3', { clase: 'profesor-nombre-academia', texto: prof.nombre }));
            datosCab.appendChild(crearElemento('span', { clase: 'profesor-especialidad-academia', texto: prof.especialidad }));
            cabecera.append(avatar, datosCab);

            const bio = crearElemento('p', { clase: 'profesor-bio-academia', texto: prof.biografia });

            const detalles = crearElemento('ul', { clase: 'profesor-detalles-lista' });
            const itemExp = crearElemento('li');
            itemExp.appendChild(crearElemento('i', { clase: 'fas fa-clock', atributos: { 'aria-hidden': 'true' } }));
            itemExp.appendChild(document.createTextNode(prof.experiencia));
            detalles.appendChild(itemExp);

            (prof.logros || []).forEach((logro) => {
                const li = crearElemento('li');
                li.appendChild(crearElemento('i', { clase: 'fas fa-trophy', atributos: { 'aria-hidden': 'true' } }));
                li.appendChild(document.createTextNode(logro));
                detalles.appendChild(li);
            });

            (prof.certificaciones || []).forEach((cert) => {
                const li = crearElemento('li');
                li.appendChild(crearElemento('i', { clase: 'fas fa-certificate', atributos: { 'aria-hidden': 'true' } }));
                li.appendChild(document.createTextNode(cert));
                detalles.appendChild(li);
            });

            const redes = crearElemento('div', { clase: 'profesor-redes' });
            const ig = crearElemento('a', {
                clase: 'profesor-red-enlace profesor-red-enlace-instagram',
                atributos: {
                    href: prof.redes.instagram,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    'aria-label': `Instagram de ${prof.nombre}`
                }
            });
            ig.appendChild(crearElemento('i', { clase: 'fab fa-instagram', atributos: { 'aria-hidden': 'true' } }));
            const fb = crearElemento('a', {
                clase: 'profesor-red-enlace profesor-red-enlace-facebook',
                atributos: {
                    href: prof.redes.facebook,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    'aria-label': `Facebook de ${prof.nombre}`
                }
            });
            fb.appendChild(crearElemento('i', { clase: 'fab fa-facebook-f', atributos: { 'aria-hidden': 'true' } }));
            redes.append(ig, fb);

            tarjeta.append(cabecera, bio, detalles, redes);
            fragmento.appendChild(tarjeta);
        });

        cuadricula.appendChild(fragmento);
    };

    // Renderiza los espacios preparados de galería e instalaciones
    const renderizarGaleria = () => {
        const cuadricula = document.getElementById('academiaGaleria');
        if (!cuadricula) return;
        cuadricula.innerHTML = '';

        const fragmento = document.createDocumentFragment();
        academia.galeria.forEach((foto) => {
            const tarjeta = crearElemento('article', { clase: 'galeria-espacio-tarjeta' });
            tarjeta.appendChild(crearElemento('span', { clase: 'galeria-categoria-etiqueta', texto: foto.categoria }));

            const centro = crearElemento('div', { clase: 'galeria-icono-centro' });
            centro.appendChild(crearElemento('i', { clase: `fas ${foto.icono}`, atributos: { 'aria-hidden': 'true' } }));
            centro.appendChild(crearElemento('small', { texto: foto.etiqueta }));

            tarjeta.append(centro, crearElemento('h3', { texto: foto.titulo }));
            fragmento.appendChild(tarjeta);
        });

        cuadricula.appendChild(fragmento);
    };

    // Renderiza programas por edad, beneficios, requisitos, equipamiento y preguntas frecuentes
    const renderizarApartadosAdicionales = () => {
        const progCont = document.getElementById('academiaProgramas');
        const extraCont = document.getElementById('academiaInfoExtra');
        const faqCont = document.getElementById('academiaFaq');

        if (progCont) {
            progCont.innerHTML = '';
            academia.programas.forEach((prog) => {
                const tarjeta = crearElemento('article', { clase: 'tarjeta-programa' });
                tarjeta.appendChild(crearElemento('span', { clase: 'programa-edad', texto: prog.edad }));
                tarjeta.appendChild(crearElemento('h3', { texto: prog.nombre }));
                tarjeta.appendChild(crearElemento('p', { texto: prog.detalle }));
                progCont.appendChild(tarjeta);
            });
        }

        if (extraCont) {
            extraCont.innerHTML = '';
            const bloques = [
                { titulo: 'Beneficios de Entrenar', items: academia.beneficios },
                { titulo: 'Requisitos de Ingreso', items: academia.requisitos },
                { titulo: 'Equipamiento Recomendado', items: academia.equipamiento }
            ];
            bloques.forEach((bloque) => {
                const tarjeta = crearElemento('article', { clase: 'proposito-tarjeta' });
                tarjeta.appendChild(crearElemento('h3', { texto: bloque.titulo }));
                const ul = crearElemento('ul');
                bloque.items.forEach((texto) => {
                    const li = crearElemento('li');
                    li.appendChild(crearElemento('i', { clase: 'fas fa-check-circle', atributos: { 'aria-hidden': 'true' } }));
                    li.appendChild(document.createTextNode(texto));
                    ul.appendChild(li);
                });
                tarjeta.appendChild(ul);
                extraCont.appendChild(tarjeta);
            });
        }

        if (faqCont) {
            faqCont.innerHTML = '';
            academia.preguntasFrecuentes.forEach((faq, idx) => {
                const item = crearElemento('div', { clase: `faq-item${idx === 0 ? ' abierto' : ''}` });
                const btn = crearElemento('button', {
                    clase: 'faq-pregunta',
                    atributos: { type: 'button' }
                });
                btn.appendChild(document.createTextNode(faq.pregunta));
                btn.appendChild(crearElemento('i', { clase: 'fas fa-chevron-down', atributos: { 'aria-hidden': 'true' } }));

                btn.addEventListener('click', () => {
                    item.classList.toggle('abierto');
                });

                const resp = crearElemento('div', { clase: 'faq-respuesta', texto: faq.respuesta });
                item.append(btn, resp);
                faqCont.appendChild(item);
            });
        }
    };

    // Renderiza ubicación, mapa embebido, botones de indicaciones y canales de contacto (sin target="_blank")
    const renderizarUbicacionYContacto = () => {
        const dirEl = document.getElementById('academiaDireccion');
        const refEl = document.getElementById('academiaReferencia');
        const ciudadEl = document.getElementById('academiaCiudadBarrio');
        const mapaFrame = document.getElementById('academiaMapaIframe');
        const btnMaps = document.getElementById('btnAbrirMaps');
        const btnIndicaciones = document.getElementById('btnIndicaciones');
        const btnCopiar = document.getElementById('btnCopiarDireccion');
        const canalesCont = document.getElementById('academiaContactoCanales');
        const toast = document.getElementById('toastAcademia');
        const toastTexto = document.getElementById('toastAcademiaTexto');

        if (dirEl) dirEl.textContent = academia.direccion;
        if (refEl) refEl.textContent = academia.referenciaLlegada;
        if (ciudadEl) ciudadEl.textContent = `${academia.ciudad} · ${academia.barrio}`;

        const { lat, lng } = academia.coordenadas;
        const urlMaps = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
        const urlIndicaciones = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
        const urlEmbed = `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;

        if (mapaFrame) mapaFrame.src = urlEmbed;
        if (btnMaps) btnMaps.href = urlMaps;
        if (btnIndicaciones) btnIndicaciones.href = urlIndicaciones;

        if (btnCopiar) {
            btnCopiar.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(academia.direccion);
                    if (toast && toastTexto) {
                        toastTexto.textContent = `Dirección de ${academia.nombre} copiada`;
                        toast.classList.add('visible');
                        setTimeout(() => toast.classList.remove('visible'), 2500);
                    }
                } catch {
                    if (toast && toastTexto) {
                        toastTexto.textContent = academia.direccion;
                        toast.classList.add('visible');
                        setTimeout(() => toast.classList.remove('visible'), 2500);
                    }
                }
            });
        }

        if (canalesCont) {
            canalesCont.innerHTML = '';
            const canales = [
                { icono: 'fa-phone', tipo: 'telefono', titulo: 'Teléfono', valor: academia.telefono, href: `tel:${academia.telefonoEnlace}` },
                { icono: 'fab fa-whatsapp', tipo: 'whatsapp', titulo: 'WhatsApp', valor: academia.telefono, href: `https://wa.me/${academia.whatsapp}` },
                { icono: 'fa-envelope', tipo: 'correo', titulo: 'Correo', valor: academia.correo, href: `mailto:${academia.correo}` },
                { icono: 'fab fa-instagram', tipo: 'instagram', titulo: 'Instagram', valor: `@${academia.id.replace('-', '')}.demo`, href: academia.redes.instagram },
                { icono: 'fab fa-facebook-f', tipo: 'facebook', titulo: 'Facebook', valor: `@${academia.id.replace('-', '')}.demo`, href: academia.redes.facebook }
            ];

            canales.forEach((canal) => {
                const enlace = crearElemento('a', {
                    clase: `canal-enlace canal-enlace-${canal.tipo}`,
                    atributos: { href: canal.href }
                });
                if (canal.tipo === 'instagram' || canal.tipo === 'facebook') {
                    enlace.setAttribute('target', '_blank');
                    enlace.setAttribute('rel', 'noopener noreferrer');
                }
                const iconoClass = canal.icono.includes(' ') ? canal.icono : `fas ${canal.icono}`;
                enlace.appendChild(crearElemento('i', { clase: iconoClass, atributos: { 'aria-hidden': 'true' } }));
                const info = crearElemento('div');
                info.appendChild(crearElemento('strong', { texto: canal.titulo }));
                info.appendChild(crearElemento('span', { texto: canal.valor }));
                enlace.appendChild(info);
                canalesCont.appendChild(enlace);
            });
        }
    };

    // Inicializa toda la página de la academia seleccionada
    actualizarLogoNavbar();
    renderizarBanner();
    renderizarPresentacion();
    renderizarDisciplinas();
    renderizarHorarios();
    renderizarProfesores();
    renderizarGaleria();
    renderizarApartadosAdicionales();
    renderizarUbicacionYContacto();
});
