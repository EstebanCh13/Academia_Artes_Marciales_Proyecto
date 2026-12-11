// Sistema global de accesibilidad para todas las páginas de Liga MMA Boyacá (persistencia, temas y atajos de teclado)
(() => {
    'use strict';

    const CLAVE_ALMACENAMIENTO = 'ligaMmaPreferenciasAccesibilidadV1';
    const ESCALA_MINIMA = 85;
    const ESCALA_MAXIMA = 200;
    const PASO_ESCALA = 15;

    // Estado por defecto cuando no hay preferencias guardadas
    const PREFERENCIAS_BASE = Object.freeze({
        escalaTexto: 100,
        invertirColores: false,
        altoContraste: false,
        resaltarEnlaces: false,
        fuenteLegible: false,
        espaciadoTexto: false,
        reducirAnimaciones: false
    });

    let preferencias = { ...PREFERENCIAS_BASE };
    let panelAbierto = false;

    // Lee las preferencias desde localStorage protegiendo contra datos dañados o bloqueo de almacenamiento
    const cargarPreferencias = () => {
        try {
            const crudo = window.localStorage.getItem(CLAVE_ALMACENAMIENTO);
            if (!crudo) return { ...PREFERENCIAS_BASE };
            const parsed = JSON.parse(crudo);
            if (!parsed || typeof parsed !== 'object') return { ...PREFERENCIAS_BASE };

            const escala = Number(parsed.escalaTexto);
            const escalaValida = Number.isFinite(escala)
                ? Math.min(ESCALA_MAXIMA, Math.max(ESCALA_MINIMA, Math.round(escala)))
                : 100;

            // Si ambos estuvieran activos por error manual, prioriza el modo invertido
            const invertir = Boolean(parsed.invertirColores);
            const contraste = invertir ? false : Boolean(parsed.altoContraste);

            return {
                escalaTexto: escalaValida,
                invertirColores: invertir,
                altoContraste: contraste,
                resaltarEnlaces: Boolean(parsed.resaltarEnlaces),
                fuenteLegible: Boolean(parsed.fuenteLegible),
                espaciadoTexto: Boolean(parsed.espaciadoTexto),
                reducirAnimaciones: Boolean(parsed.reducirAnimaciones)
            };
        } catch {
            return { ...PREFERENCIAS_BASE };
        }
    };

    // Guarda las preferencias actuales en localStorage sin afectar otras claves del sitio
    const guardarPreferencias = () => {
        try {
            window.localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(preferencias));
        } catch {
            // Silencioso si el navegador bloquea el almacenamiento local
        }
    };

    // Aplica inmediatamente las clases y la escala de fuente sobre <html>
    const aplicarPreferenciasAlDocumento = () => {
        const raiz = document.documentElement;
        raiz.style.fontSize = `${preferencias.escalaTexto}%`;

        if (preferencias.escalaTexto > 115) {
            raiz.setAttribute('data-a11y-texto', 'grande');
        } else {
            raiz.removeAttribute('data-a11y-texto');
        }

        raiz.classList.toggle('a11y-invertir', preferencias.invertirColores);
        raiz.classList.toggle('a11y-contraste', preferencias.altoContraste);
        raiz.classList.toggle('a11y-enlaces', preferencias.resaltarEnlaces);
        raiz.classList.toggle('a11y-fuente', preferencias.fuenteLegible);
        raiz.classList.toggle('a11y-espaciado', preferencias.espaciadoTexto);
        raiz.classList.toggle('a11y-animaciones', preferencias.reducirAnimaciones);
    };

    // Aplica lo antes posible para evitar parpadeos al navegar entre páginas
    preferencias = cargarPreferencias();
    aplicarPreferenciasAlDocumento();

    // Construye un nodo HTML limpio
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

    document.addEventListener('DOMContentLoaded', () => {
        // 1. Inyecta el enlace para saltar al contenido principal si no existe aún
        const mainEl = document.querySelector('main');
        if (mainEl && !document.querySelector('.a11y-saltar-contenido')) {
            if (!mainEl.id) mainEl.id = 'contenidoPrincipal';
            if (!mainEl.hasAttribute('tabindex')) mainEl.setAttribute('tabindex', '-1');
            const enlaceSaltar = crearElemento('a', {
                clase: 'a11y-saltar-contenido',
                texto: 'Saltar al contenido principal',
                atributos: { href: `#${mainEl.id}` }
            });
            document.body.insertBefore(enlaceSaltar, document.body.firstChild);
        }

        // 2. Crea el botón flotante universal y el panel de configuración accesible
        const botonFlotante = crearElemento('button', {
            clase: 'a11y-boton-flotante',
            atributos: {
                type: 'button',
                id: 'a11yBotonFlotante',
                'aria-label': 'Abrir herramientas de accesibilidad',
                'aria-expanded': 'false',
                'aria-controls': 'a11yPanel',
                title: 'Herramientas de accesibilidad'
            }
        });
        botonFlotante.appendChild(crearElemento('i', {
            clase: 'fas fa-universal-access',
            atributos: { 'aria-hidden': 'true' }
        }));

        const panel = crearElemento('section', {
            clase: 'a11y-panel',
            atributos: {
                id: 'a11yPanel',
                role: 'region',
                'aria-label': 'Panel de herramientas de accesibilidad',
                hidden: ''
            }
        });

        // Cabecera del panel
        const cabecera = crearElemento('div', { clase: 'a11y-panel-cabecera' });
        const titulo = crearElemento('h2', { clase: 'a11y-panel-titulo' });
        titulo.appendChild(crearElemento('i', { clase: 'fas fa-universal-access', atributos: { 'aria-hidden': 'true' } }));
        titulo.appendChild(document.createTextNode('Accesibilidad'));

        const btnCerrar = crearElemento('button', {
            clase: 'a11y-boton-cerrar',
            atributos: { type: 'button', 'aria-label': 'Cerrar panel de accesibilidad' }
        });
        btnCerrar.appendChild(crearElemento('i', { clase: 'fas fa-times', atributos: { 'aria-hidden': 'true' } }));
        cabecera.append(titulo, btnCerrar);

        // Grupo 1: Tamaño del texto (85% hasta 200%)
        const grupoTexto = crearElemento('div', { clase: 'a11y-grupo' });
        const grupoTextoCab = crearElemento('div', { clase: 'a11y-grupo-titulo' });
        grupoTextoCab.appendChild(crearElemento('span', { texto: 'Tamaño del texto' }));
        const porcentajeTexto = crearElemento('span', {
            texto: `${preferencias.escalaTexto}%`,
            atributos: { id: 'a11yTextoPorcentaje' }
        });
        grupoTextoCab.appendChild(porcentajeTexto);

        const controlesTexto = crearElemento('div', { clase: 'a11y-texto-controles' });
        const btnReducir = crearElemento('button', {
            clase: 'a11y-btn-mini',
            texto: 'A-',
            atributos: { type: 'button', 'aria-label': 'Reducir tamaño del texto' }
        });
        const btnNormal = crearElemento('button', {
            clase: 'a11y-btn-mini',
            texto: 'Normal',
            atributos: { type: 'button', 'aria-label': 'Restablecer tamaño normal del texto' }
        });
        const btnAumentar = crearElemento('button', {
            clase: 'a11y-btn-mini',
            texto: 'A+',
            atributos: { type: 'button', 'aria-label': 'Aumentar tamaño del texto hasta 200%' }
        });
        controlesTexto.append(btnReducir, btnNormal, btnAumentar);
        grupoTexto.append(grupoTextoCab, controlesTexto);

        // Grupo 2: Modos visuales y de lectura
        const grupoModos = crearElemento('div', { clase: 'a11y-grupo' });
        const grupoModosCab = crearElemento('div', { clase: 'a11y-grupo-titulo' });
        grupoModosCab.appendChild(crearElemento('span', { texto: 'Opciones visuales y lectura' }));

        const listaOpciones = crearElemento('div', { clase: 'a11y-opciones-lista' });
        const definicionOpciones = [
            { clave: 'invertirColores', etiqueta: 'Invertir colores', icono: 'fa-circle-half-stroke' },
            { clave: 'altoContraste', etiqueta: 'Alto contraste', icono: 'fa-adjust' },
            { clave: 'resaltarEnlaces', etiqueta: 'Resaltar enlaces', icono: 'fa-link' },
            { clave: 'fuenteLegible', etiqueta: 'Fuente legible', icono: 'fa-font' },
            { clave: 'espaciadoTexto', etiqueta: 'Espaciado de texto', icono: 'fa-text-height' },
            { clave: 'reducirAnimaciones', etiqueta: 'Reducir animaciones', icono: 'fa-ban' }
        ];

        const botonesOpciones = {};
        definicionOpciones.forEach((op) => {
            const btn = crearElemento('button', {
                clase: 'a11y-opcion-btn',
                atributos: {
                    type: 'button',
                    'aria-pressed': String(Boolean(preferencias[op.clave]))
                }
            });

            const izq = crearElemento('span', { clase: 'a11y-opcion-etiqueta' });
            izq.appendChild(crearElemento('i', { clase: `fas ${op.icono}`, atributos: { 'aria-hidden': 'true' } }));
            izq.appendChild(document.createTextNode(op.etiqueta));

            const estadoSpan = crearElemento('span', {
                clase: 'a11y-opcion-estado',
                texto: preferencias[op.clave] ? 'Activo' : 'No'
            });

            btn.append(izq, estadoSpan);
            btn.addEventListener('click', () => alternarOpcion(op.clave, op.etiqueta));
            botonesOpciones[op.clave] = { btn, estadoSpan };
            listaOpciones.appendChild(btn);
        });
        grupoModos.append(grupoModosCab, listaOpciones);

        // Botón Restablecer todo
        const btnRestablecer = crearElemento('button', {
            clase: 'a11y-restablecer-btn',
            atributos: { type: 'button' }
        });
        btnRestablecer.appendChild(crearElemento('i', { clase: 'fas fa-rotate-left', atributos: { 'aria-hidden': 'true' } }));
        btnRestablecer.appendChild(document.createTextNode('Restablecer accesibilidad'));

        // Región viva para lectores de pantalla
        const regionViva = crearElemento('div', {
            clase: 'a11y-estado-vivo',
            atributos: { 'aria-live': 'polite' }
        });

        panel.append(cabecera, grupoTexto, grupoModos, btnRestablecer, regionViva);
        document.body.append(botonFlotante, panel);

        const anunciar = (mensaje) => {
            regionViva.textContent = '';
            setTimeout(() => {
                regionViva.textContent = mensaje;
            }, 30);
        };

        // Sincroniza los estados visuales del panel con el objeto de preferencias
        const sincronizarInterfazPanel = () => {
            porcentajeTexto.textContent = `${preferencias.escalaTexto}%`;
            btnReducir.disabled = preferencias.escalaTexto <= ESCALA_MINIMA;
            btnAumentar.disabled = preferencias.escalaTexto >= ESCALA_MAXIMA;

            Object.entries(botonesOpciones).forEach(([clave, ref]) => {
                const activo = Boolean(preferencias[clave]);
                ref.btn.setAttribute('aria-pressed', String(activo));
                ref.estadoSpan.textContent = activo ? 'Activo' : 'No';
            });
        };

        const alternarPanel = (abrir) => {
            panelAbierto = typeof abrir === 'boolean' ? abrir : !panelAbierto;
            botonFlotante.setAttribute('aria-expanded', String(panelAbierto));
            if (panelAbierto) {
                panel.removeAttribute('hidden');
                btnCerrar.focus();
            } else {
                panel.setAttribute('hidden', '');
                botonFlotante.focus();
            }
        };

        const alternarOpcion = (clave, etiqueta) => {
            const nuevoValor = !preferencias[clave];
            preferencias[clave] = nuevoValor;

            // Evita conflictos entre Invertir Colores y Alto Contraste haciéndolos mutuamente excluyentes
            if (clave === 'invertirColores' && nuevoValor) {
                preferencias.altoContraste = false;
            } else if (clave === 'altoContraste' && nuevoValor) {
                preferencias.invertirColores = false;
            }

            aplicarPreferenciasAlDocumento();
            guardarPreferencias();
            sincronizarInterfazPanel();
            anunciar(`${etiqueta} ${nuevoValor ? 'activado' : 'desactivado'}`);
        };

        btnAumentar.addEventListener('click', () => {
            preferencias.escalaTexto = Math.min(ESCALA_MAXIMA, preferencias.escalaTexto + PASO_ESCALA);
            aplicarPreferenciasAlDocumento();
            guardarPreferencias();
            sincronizarInterfazPanel();
            anunciar(`Tamaño del texto al ${preferencias.escalaTexto}%`);
        });

        btnReducir.addEventListener('click', () => {
            preferencias.escalaTexto = Math.max(ESCALA_MINIMA, preferencias.escalaTexto - PASO_ESCALA);
            aplicarPreferenciasAlDocumento();
            guardarPreferencias();
            sincronizarInterfazPanel();
            anunciar(`Tamaño del texto al ${preferencias.escalaTexto}%`);
        });

        btnNormal.addEventListener('click', () => {
            preferencias.escalaTexto = 100;
            aplicarPreferenciasAlDocumento();
            guardarPreferencias();
            sincronizarInterfazPanel();
            anunciar('Tamaño del texto restablecido al 100%');
        });

        btnRestablecer.addEventListener('click', () => {
            preferencias = { ...PREFERENCIAS_BASE };
            try {
                window.localStorage.removeItem(CLAVE_ALMACENAMIENTO);
            } catch {
                // Ignora si no hay acceso al almacenamiento
            }
            aplicarPreferenciasAlDocumento();
            sincronizarInterfazPanel();
            anunciar('Todas las opciones de accesibilidad han sido restablecidas');
        });

        botonFlotante.addEventListener('click', () => alternarPanel());
        btnCerrar.addEventListener('click', () => alternarPanel(false));

        // Cierra el panel con la tecla Escape y devuelve el foco al botón flotante
        document.addEventListener('keydown', (evento) => {
            if (evento.key === 'Escape' && panelAbierto) {
                evento.preventDefault();
                alternarPanel(false);
            }
        });

        // Mantiene sincronizadas las preferencias si el usuario tiene varias pestañas abiertas
        window.addEventListener('storage', (evento) => {
            if (evento.key === CLAVE_ALMACENAMIENTO) {
                preferencias = cargarPreferencias();
                aplicarPreferenciasAlDocumento();
                sincronizarInterfazPanel();
            }
        });

        sincronizarInterfazPanel();
    });
})();
