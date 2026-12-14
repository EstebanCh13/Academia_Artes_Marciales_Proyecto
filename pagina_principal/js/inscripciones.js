// Espera a que toda la estructura HTML esté lista antes de ejecutar la lógica de Inscripciones
document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const CLAVE_STORAGE = 'ligaMmaBoyaca_solicitudes';
    const TAMANO_MAXIMO_BYTES = 5 * 1024 * 1024; // 5 MB

    // Reglas estrictas por cada documento requerido (evita errores al subir imágenes o PDF)
    const REGLAS_DOCUMENTOS = Object.freeze({
        identidad: {
            inputId: 'archivoIdentidad',
            errorId: 'error-archivoIdentidad',
            etiqueta: 'Documento de identidad',
            extensiones: ['pdf', 'jpg', 'jpeg'],
            mimes: ['application/pdf', 'image/jpeg'],
            mensajeFormato: 'Formato no válido. Adjunta un archivo PDF o JPG.'
        },
        medico: {
            inputId: 'archivoMedico',
            errorId: 'error-archivoMedico',
            etiqueta: 'Certificado médico',
            extensiones: ['pdf', 'jpg', 'jpeg', 'png'],
            mimes: ['application/pdf', 'image/jpeg', 'image/png'],
            mensajeFormato: 'Formato no válido. Adjunta PDF, JPG o PNG.'
        },
        eps: {
            inputId: 'archivoEps',
            errorId: 'error-archivoEps',
            etiqueta: 'Afiliación a salud (EPS)',
            extensiones: ['pdf'],
            mimes: ['application/pdf'],
            mensajeFormato: 'Formato no válido. Adjunta el certificado en PDF.'
        },
        foto: {
            inputId: 'archivoFoto',
            errorId: 'error-archivoFoto',
            etiqueta: 'Fotografía tipo carné',
            extensiones: ['jpg', 'jpeg', 'png'],
            mimes: ['image/jpeg', 'image/png'],
            mensajeFormato: 'Formato no válido. Sube una fotografía JPG o PNG.'
        }
    });

    // Definición visual de los estados que manejará el panel administrativo
    const CONFIG_ESTADOS = Object.freeze({
        aprobada: {
            clase: 'aprobada',
            icono: 'fa-circle-check',
            titulo: 'Solicitud aprobada',
            progreso: ['completado', 'completado', 'completado']
        },
        en_revision: {
            clase: 'en_revision',
            icono: 'fa-hourglass-half',
            titulo: 'En revisión',
            progreso: ['completado', 'alerta', '']
        },
        correccion: {
            clase: 'correccion',
            icono: 'fa-triangle-exclamation',
            titulo: 'Requiere corrección',
            progreso: ['completado', 'alerta', '']
        },
        rechazada: {
            clase: 'rechazada',
            icono: 'fa-circle-xmark',
            titulo: 'Solicitud rechazada',
            progreso: ['completado', 'completado', 'fallo']
        },
        no_encontrada: {
            clase: 'no_encontrada',
            icono: 'fa-circle-info',
            titulo: 'Sin registro',
            progreso: ['', '', '']
        }
    });

    // Registros base de muestra para visualizar cada estado de respuesta administrativa
    const SOLICITUDES_DEMO = Object.freeze({
        '1020304050': {
            documento: '1020304050',
            radicado: 'LMB-2026-0142',
            aspirante: 'Jordi El Niño Prodigio',
            sede: 'Sede Tunja',
            fecha: '18 mayo 2026',
            estado: 'aprobada',
            observacion: 'Tu documentación fue validada. Acércate a la Sede Tunja con tu documento físico para activar tu carné y horario.'
        },
        '5040302010': {
            documento: '5040302010',
            radicado: 'LMB-2026-0189',
            aspirante: 'chuy Almada',
            sede: 'Sede Duitama',
            fecha: '29 mayo 2026',
            estado: 'en_revision',
            observacion: 'La coordinación deportiva está validando tu certificado médico y afiliación EPS. Tiempo estimado: 24 a 48 horas hábiles.'
        },
        '1010101010': {
            documento: '1010101010',
            radicado: 'LMB-2026-0174',
            aspirante: 'Jaramillo Julio',
            sede: 'Sede Sogamoso',
            fecha: '24 mayo 2026',
            estado: 'correccion',
            observacion: 'El certificado médico adjunto no es legible. Por favor preséntalo nuevamente o envíalo actualizado al correo de la sede.'
        },
        '0101010101': {
            documento: '0101010101',
            radicado: 'LMB-2026-0118',
            aspirante: 'Baki Hatma',
            sede: 'Sede Tunja',
            fecha: '10 mayo 2026',
            estado: 'rechazada',
            observacion: 'El certificado médico indica restricción temporal para deportes de contacto. Podrás postularte nuevamente cuando tengas aval médico.'
        }
    });

    // Referencias del DOM
    const elementos = {
        formulario: document.getElementById('formularioInscripcion'),
        modalRevision: document.getElementById('modalRevisionSolicitud'),
        resumenRevision: document.getElementById('resumenRevisionSolicitud'),
        btnEditarSolicitud: document.getElementById('botonEditarSolicitud'),
        btnConfirmarSolicitud: document.getElementById('botonConfirmarSolicitud'),
        btnEnviarSolicitud: document.getElementById('botonEnviarSolicitud'),
        cajaConfirmacion: document.getElementById('cajaConfirmacionEnvio'),
        textoConfirmacion: document.getElementById('textoConfirmacionEnvio'),
        resumenConfirmacion: document.getElementById('resumenConfirmacionEnvio'),
        btnConsultarRecien: document.getElementById('botonConsultarRecienEnviada'),
        btnNuevaInscripcion: document.getElementById('botonNuevaInscripcion'),
        fechaNacimiento: document.getElementById('fechaNacimiento'),
        opcionAdulto: document.getElementById('opcionAdulto'),
        opcionMenor: document.getElementById('opcionMenor'),
        bloqueAcudiente: document.getElementById('bloqueAcudiente'),
        opcionesSede: document.getElementById('opcionesSede'),
        cuadriculaDocumentos: document.getElementById('cuadriculaDocumentos'),
        aceptaTerminos: document.getElementById('aceptaTerminos'),
        btnVerTerminos: document.getElementById('botonVerTerminos'),
        cajaTerminos: document.getElementById('cajaTerminos'),
        formularioConsulta: document.getElementById('formularioConsulta'),
        documentoConsulta: document.getElementById('documentoConsulta'),
        resultadoConsulta: document.getElementById('resultadoConsulta'),
        botonesPruebaEstados: document.getElementById('botonesPruebaEstados')
    };

    const camposAcudiente = [
        'nombreAcudiente',
        'documentoAcudiente',
        'parentescoAcudiente',
        'telefonoAcudiente'
    ];

    // Almacena los archivos validados y las URLs de vista previa para liberarlas sin fugas de memoria
    const estadoArchivos = {
        identidad: { archivo: null, previewUrl: null },
        medico: { archivo: null, previewUrl: null },
        eps: { archivo: null, previewUrl: null },
        foto: { archivo: null, previewUrl: null }
    };

    let ultimoDocumentoRadicado = '';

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

    // Normaliza un documento quitando separadores habituales y pasando letras a mayúscula
    const normalizarDocumento = (valor) => String(valor || '').replace(/[.\s-]/g, '').trim().toUpperCase();

    const filtrarNombre = (valor) => String(valor || '').replace(/[^\p{L}\s'’-]/gu, '');

    const normalizarEntradaDocumento = (tipo, valor) => {
        const contenido = String(valor || '');
        if (tipo === 'PA') return contenido.replace(/[^a-z\d]/gi, '').toUpperCase().slice(0, 8);
        return contenido.replace(/\D/g, '').slice(0, 15);
    };

    // Formatea el tamaño de archivo en KB o MB legible
    const formatearTamano = (bytes) => {
        if (bytes < 1024 * 1024) {
            return `${Math.max(1, Math.round(bytes / 1024))} KB`;
        }
        return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    };

    // Muestra u oculta el mensaje de error debajo de un campo o zona de carga
    const mostrarErrorCampo = (idCampo, mensaje) => {
        const campo = document.getElementById(idCampo);
        const nodoError = document.getElementById(`error-${idCampo}`);
        if (campo) {
            campo.classList.toggle('invalido', Boolean(mensaje));
        }
        if (nodoError) {
            nodoError.textContent = mensaje || '';
            nodoError.classList.toggle('visible', Boolean(mensaje));
        }
    };

    // Lee solicitudes almacenadas localmente (resiste entornos sin localStorage)
    const leerSolicitudesGuardadas = () => {
        try {
            const bruto = window.localStorage?.getItem(CLAVE_STORAGE);
            const datos = bruto ? JSON.parse(bruto) : {};
            return datos && typeof datos === 'object' ? datos : {};
        } catch {
            return {};
        }
    };

    const guardarSolicitudLocal = (solicitud) => {
        try {
            const actuales = leerSolicitudesGuardadas();
            actuales[solicitud.documentoNormalizado] = solicitud;
            window.localStorage?.setItem(CLAVE_STORAGE, JSON.stringify(actuales));
        } catch {
            // Silencioso si el navegador bloquea almacenamiento local
        }
    };

    // Calcula la edad exacta en años a partir de YYYY-MM-DD
    const calcularEdad = (fechaTexto) => {
        if (!fechaTexto) return null;
        const nacimiento = new Date(`${fechaTexto}T00:00:00`);
        if (Number.isNaN(nacimiento.getTime())) return null;

        const hoy = new Date();
        let edad = hoy.getFullYear() - nacimiento.getFullYear();
        const mesDiff = hoy.getMonth() - nacimiento.getMonth();
        if (mesDiff < 0 || (mesDiff === 0 && hoy.getDate() < nacimiento.getDate())) {
            edad -= 1;
        }
        return edad;
    };

    // Actualiza la visibilidad y obligatoriedad de los campos del acudiente
    const actualizarTipoAspirante = (tipo) => {
        const esMenor = tipo === 'menor';

        if (elementos.opcionAdulto) {
            elementos.opcionAdulto.classList.toggle('activa', !esMenor);
            const radio = elementos.opcionAdulto.querySelector('input[type="radio"]');
            if (radio) radio.checked = !esMenor;
        }
        if (elementos.opcionMenor) {
            elementos.opcionMenor.classList.toggle('activa', esMenor);
            const radio = elementos.opcionMenor.querySelector('input[type="radio"]');
            if (radio) radio.checked = esMenor;
        }

        if (elementos.bloqueAcudiente) {
            elementos.bloqueAcudiente.hidden = !esMenor;
        }

        camposAcudiente.forEach((idCampo) => {
            const input = document.getElementById(idCampo);
            if (!input) return;
            input.required = esMenor;
            if (!esMenor) {
                mostrarErrorCampo(idCampo, '');
            }
        });
    };

    // Sincroniza selección visual de tarjetas de radio (aspirante y sede)
    const inicializarGruposRadio = () => {
        document.querySelectorAll('input[name="tipoAspirante"]').forEach((radio) => {
            radio.addEventListener('change', (evento) => {
                actualizarTipoAspirante(evento.target.value);
            });
        });

        if (elementos.opcionesSede) {
            const radiosSede = elementos.opcionesSede.querySelectorAll('input[name="sede"]');
            radiosSede.forEach((radio) => {
                radio.addEventListener('change', () => {
                    elementos.opcionesSede.querySelectorAll('.tarjeta-opcion').forEach((tarjeta) => {
                        const input = tarjeta.querySelector('input[type="radio"]');
                        tarjeta.classList.toggle('activa', Boolean(input?.checked));
                    });
                });
            });
        }

        if (elementos.fechaNacimiento) {
            elementos.fechaNacimiento.addEventListener('change', () => {
                const edad = calcularEdad(elementos.fechaNacimiento.value);
                if (edad !== null && edad >= 0) {
                    actualizarTipoAspirante(edad < 18 ? 'menor' : 'adulto');
                }
                mostrarErrorCampo('fechaNacimiento', '');
            });
        }
    };

    // Libera de forma segura una URL temporal de previsualización si existe
    const liberarPreview = (docKey) => {
        const registro = estadoArchivos[docKey];
        if (registro?.previewUrl && typeof URL !== 'undefined' && typeof URL.revokeObjectURL === 'function') {
            try {
                URL.revokeObjectURL(registro.previewUrl);
            } catch {
                // Ignorar si la URL ya fue liberada
            }
        }
        if (registro) {
            registro.previewUrl = null;
        }
    };

    // Limpia un documento adjunto sin dejar residuos ni errores
    const limpiarDocumento = (docKey) => {
        const regla = REGLAS_DOCUMENTOS[docKey];
        if (!regla) return;

        liberarPreview(docKey);
        estadoArchivos[docKey].archivo = null;

        const input = document.getElementById(regla.inputId);
        if (input) input.value = '';

        const zona = elementos.cuadriculaDocumentos?.querySelector(`[data-doc-key="${docKey}"]`);
        if (zona) {
            zona.classList.remove('cargado', 'error-carga');
            const estadoCaja = zona.querySelector('.carga-archivo-estado');
            if (estadoCaja) {
                estadoCaja.innerHTML = '';
                estadoCaja.hidden = true;
            }
        }
    };

    // Valida formato, extensión, tamaño y actualiza la vista previa sin errores
    const procesarArchivoDocumento = (docKey, archivo) => {
        const regla = REGLAS_DOCUMENTOS[docKey];
        if (!regla) return false;

        const zona = elementos.cuadriculaDocumentos?.querySelector(`[data-doc-key="${docKey}"]`);
        const input = document.getElementById(regla.inputId);

        if (!archivo) {
            limpiarDocumento(docKey);
            return false;
        }

        const nombre = String(archivo.name || '');
        const extension = nombre.includes('.') ? nombre.split('.').pop().toLowerCase() : '';
        const mime = String(archivo.type || '').toLowerCase();

        const extensionValida = regla.extensiones.includes(extension);
        const mimeValido = !mime || regla.mimes.includes(mime);

        if (!extensionValida || !mimeValido) {
            limpiarDocumento(docKey);
            if (zona) zona.classList.add('error-carga');
            mostrarErrorCampo(regla.inputId, regla.mensajeFormato);
            return false;
        }

        if (archivo.size <= 0) {
            limpiarDocumento(docKey);
            if (zona) zona.classList.add('error-carga');
            mostrarErrorCampo(regla.inputId, 'El archivo seleccionado está vacío.');
            return false;
        }

        if (archivo.size > TAMANO_MAXIMO_BYTES) {
            limpiarDocumento(docKey);
            if (zona) zona.classList.add('error-carga');
            mostrarErrorCampo(regla.inputId, 'El archivo supera el tamaño máximo permitido de 5 MB.');
            return false;
        }

        // Archivo válido: actualizar estado y renderizar tarjeta con vista previa segura
        liberarPreview(docKey);
        estadoArchivos[docKey].archivo = archivo;
        mostrarErrorCampo(regla.inputId, '');

        if (!zona) return true;
        zona.classList.remove('error-carga');
        zona.classList.add('cargado');

        const estadoCaja = zona.querySelector('.carga-archivo-estado');
        if (!estadoCaja) return true;

        estadoCaja.innerHTML = '';
        const izq = crearElemento('div', { clase: 'archivo-info-izquierda' });

        const esImagen = ['jpg', 'jpeg', 'png'].includes(extension) || mime.startsWith('image/');
        if (esImagen && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
            const urlObj = URL.createObjectURL(archivo);
            estadoArchivos[docKey].previewUrl = urlObj;
            const miniatura = crearElemento('img', {
                clase: 'archivo-miniatura',
                atributos: { src: urlObj, alt: `Vista previa de ${regla.etiqueta}` }
            });
            miniatura.addEventListener('error', () => {
                miniatura.replaceWith(crearElemento('span', { clase: 'archivo-icono-pdf' }));
            });
            izq.appendChild(miniatura);
        } else {
            const iconoPdf = crearElemento('span', { clase: 'archivo-icono-pdf' });
            iconoPdf.appendChild(crearElemento('i', {
                clase: esImagen ? 'far fa-image' : 'far fa-file-pdf',
                atributos: { 'aria-hidden': 'true' }
            }));
            izq.appendChild(iconoPdf);
        }

        const detalles = crearElemento('div', { clase: 'archivo-detalles' });
        detalles.appendChild(crearElemento('span', { clase: 'archivo-nombre', texto: nombre }));
        detalles.appendChild(crearElemento('span', {
            clase: 'archivo-peso',
            texto: `${formatearTamano(archivo.size)} · Listo`
        }));
        izq.appendChild(detalles);

        const btnQuitar = crearElemento('button', {
            clase: 'boton-quitar-archivo',
            texto: 'Quitar',
            atributos: { type: 'button', 'aria-label': `Quitar ${regla.etiqueta}` }
        });
        btnQuitar.addEventListener('click', () => {
            limpiarDocumento(docKey);
            if (input) input.focus();
        });

        estadoCaja.append(izq, btnQuitar);
        estadoCaja.hidden = false;
        return true;
    };

    // Configura selección por clic y arrastrar/soltar (drag & drop) en las 4 zonas de carga
    const inicializarZonasCarga = () => {
        if (!elementos.cuadriculaDocumentos) return;

        Object.entries(REGLAS_DOCUMENTOS).forEach(([docKey, regla]) => {
            const input = document.getElementById(regla.inputId);
            const zona = elementos.cuadriculaDocumentos.querySelector(`[data-doc-key="${docKey}"]`);
            if (!input || !zona) return;

            input.addEventListener('change', () => {
                const archivo = input.files?.[0] || null;
                procesarArchivoDocumento(docKey, archivo);
            });

            ['dragenter', 'dragover'].forEach((nombreEvento) => {
                zona.addEventListener(nombreEvento, (evento) => {
                    evento.preventDefault();
                    zona.classList.add('arrastrando');
                });
            });

            ['dragleave', 'drop'].forEach((nombreEvento) => {
                zona.addEventListener(nombreEvento, (evento) => {
                    evento.preventDefault();
                    zona.classList.remove('arrastrando');
                });
            });

            zona.addEventListener('drop', (evento) => {
                const archivo = evento.dataTransfer?.files?.[0] || null;
                if (archivo) {
                    procesarArchivoDocumento(docKey, archivo);
                }
            });
        });
    };

    // Valida todo el formulario y retorna true si todo es correcto
    const validarFormularioCompleto = () => {
        let primerError = null;
        const registrarFallo = (idCampo, mensaje) => {
            mostrarErrorCampo(idCampo, mensaje);
            if (!primerError) {
                primerError = document.getElementById(idCampo) || document.getElementById(`error-${idCampo}`);
            }
        };

        const limpiarSiOk = (idCampo) => mostrarErrorCampo(idCampo, '');

        const nombres = document.getElementById('nombres')?.value.trim() || '';
        const patronNombre = /^\p{L}+(?:[\s'’-]+\p{L}+)*$/u;
        if (nombres.length < 2 || !patronNombre.test(nombres)) {
            registrarFallo('nombres', 'Ingresa nombres válidos; solo se permiten letras, espacios, apóstrofes y guiones.');
        }
        else limpiarSiOk('nombres');

        const apellidos = document.getElementById('apellidos')?.value.trim() || '';
        if (apellidos.length < 2 || !patronNombre.test(apellidos)) {
            registrarFallo('apellidos', 'Ingresa apellidos válidos; solo se permiten letras, espacios, apóstrofes y guiones.');
        }
        else limpiarSiOk('apellidos');

        const tipoDocumento = document.getElementById('tipoDocumento')?.value || '';
        if (!tipoDocumento) registrarFallo('tipoDocumento', 'Selecciona un tipo de documento.');
        else limpiarSiOk('tipoDocumento');

        const docRaw = document.getElementById('numeroDocumento')?.value || '';
        const docNormalizado = normalizarDocumento(docRaw);
        const documentoValido = tipoDocumento === 'PA'
            ? /^[A-Z]{2}\d{6}$/.test(docNormalizado)
            : /^\d{5,15}$/.test(docNormalizado);
        if (!documentoValido) {
            const mensajeDocumento = tipoDocumento === 'PA'
                ? 'El pasaporte debe tener 2 letras seguidas de 6 números (ej. AB123456).'
                : 'Ingresa entre 5 y 15 números, sin letras.';
            registrarFallo('numeroDocumento', mensajeDocumento);
        }
        else limpiarSiOk('numeroDocumento');

        const fechaNac = elementos.fechaNacimiento?.value || '';
        const edad = calcularEdad(fechaNac);
        if (edad === null || edad < 5 || edad > 95) {
            registrarFallo('fechaNacimiento', 'Ingresa una fecha de nacimiento válida.');
        } else {
            limpiarSiOk('fechaNacimiento');
        }

        const telefono = (document.getElementById('telefono')?.value || '').replace(/\D/g, '');
        if (telefono.length < 7 || telefono.length > 12) registrarFallo('telefono', 'Ingresa un teléfono válido.');
        else limpiarSiOk('telefono');

        const correo = document.getElementById('correo')?.value.trim() || '';
        const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexCorreo.test(correo)) registrarFallo('correo', 'Ingresa un correo electrónico válido.');
        else limpiarSiOk('correo');

        // Validación condicional de acudiente si es menor de edad
        const esMenor = document.querySelector('input[name="tipoAspirante"]:checked')?.value === 'menor';
        if (esMenor) {
            const nombreAcud = document.getElementById('nombreAcudiente')?.value.trim() || '';
            if (nombreAcud.length < 3 || !patronNombre.test(nombreAcud)) {
                registrarFallo('nombreAcudiente', 'Ingresa un nombre válido para el acudiente.');
            }
            else limpiarSiOk('nombreAcudiente');

            const docAcud = normalizarDocumento(document.getElementById('documentoAcudiente')?.value || '');
            if (!/^\d{5,15}$/.test(docAcud)) {
                registrarFallo('documentoAcudiente', 'Ingresa entre 5 y 15 números para el documento del acudiente.');
            }
            else limpiarSiOk('documentoAcudiente');

            const parentesco = document.getElementById('parentescoAcudiente')?.value.trim() || '';
            if (parentesco.length < 3 || !patronNombre.test(parentesco)) {
                registrarFallo('parentescoAcudiente', 'Indica un parentesco válido usando solo letras.');
            }
            else limpiarSiOk('parentescoAcudiente');

            const telAcud = (document.getElementById('telefonoAcudiente')?.value || '').replace(/\D/g, '');
            if (telAcud.length < 7 || telAcud.length > 12) registrarFallo('telefonoAcudiente', 'Teléfono del acudiente no válido.');
            else limpiarSiOk('telefonoAcudiente');
        }

        // Validación de los 4 archivos requeridos
        Object.entries(REGLAS_DOCUMENTOS).forEach(([docKey, regla]) => {
            if (!estadoArchivos[docKey]?.archivo) {
                const zona = elementos.cuadriculaDocumentos?.querySelector(`[data-doc-key="${docKey}"]`);
                if (zona) zona.classList.add('error-carga');
                registrarFallo(regla.inputId, `Adjunta el archivo de ${regla.etiqueta.toLowerCase()}.`);
            }
        });

        // Aceptación de términos y condiciones
        if (!elementos.aceptaTerminos?.checked) {
            registrarFallo('aceptaTerminos', 'Debes aceptar los términos y el tratamiento de datos.');
        } else {
            limpiarSiOk('aceptaTerminos');
        }

        if (primerError && typeof primerError.scrollIntoView === 'function') {
            primerError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        return !primerError;
    };

    // Limpia el mensaje de error en tiempo real cuando el usuario corrige un campo
    const inicializarLimpiezaErrores = () => {
        if (!elementos.formulario) return;
        elementos.formulario.querySelectorAll('input, select').forEach((campo) => {
            if (campo.type === 'file' || campo.type === 'radio') return;
            const evento = campo.tagName === 'SELECT' || campo.type === 'checkbox' ? 'change' : 'input';
            campo.addEventListener(evento, () => mostrarErrorCampo(campo.id, ''));
        });
    };

    const actualizarFormatoDocumento = () => {
        const tipo = document.getElementById('tipoDocumento')?.value || '';
        const documento = document.getElementById('numeroDocumento');
        if (!documento) return;

        const esPasaporte = tipo === 'PA';
        documento.inputMode = esPasaporte ? 'text' : 'numeric';
        documento.maxLength = esPasaporte ? 8 : 15;
        documento.placeholder = esPasaporte ? 'Ej. AB123456' : 'Solo números (máx. 15)';
        documento.value = normalizarEntradaDocumento(tipo, documento.value);
    };

    const inicializarValidacionesIdentidad = () => {
        if (!elementos.formulario) return;

        ['nombres', 'apellidos', 'nombreAcudiente', 'parentescoAcudiente'].forEach((idCampo) => {
            const campo = document.getElementById(idCampo);
            campo?.addEventListener('input', () => {
                const valorFiltrado = filtrarNombre(campo.value);
                if (campo.value !== valorFiltrado) campo.value = valorFiltrado;
            });
        });

        const selectorDocumento = document.getElementById('tipoDocumento');
        const numeroDocumento = document.getElementById('numeroDocumento');
        const documentoAcudiente = document.getElementById('documentoAcudiente');

        selectorDocumento?.addEventListener('change', () => {
            actualizarFormatoDocumento();
            mostrarErrorCampo('numeroDocumento', '');
        });
        numeroDocumento?.addEventListener('input', () => {
            const tipo = selectorDocumento?.value || '';
            const valorFiltrado = normalizarEntradaDocumento(tipo, numeroDocumento.value);
            if (numeroDocumento.value !== valorFiltrado) numeroDocumento.value = valorFiltrado;
        });
        documentoAcudiente?.addEventListener('input', () => {
            const valorFiltrado = documentoAcudiente.value.replace(/\D/g, '').slice(0, 15);
            if (documentoAcudiente.value !== valorFiltrado) documentoAcudiente.value = valorFiltrado;
        });

        actualizarFormatoDocumento();
    };

    // Renderiza en la tarjeta derecha el resultado de la consulta por documento
    const renderizarResultadoConsulta = (documentoBuscado) => {
        if (!elementos.resultadoConsulta) return;

        const docNormalizado = normalizarDocumento(documentoBuscado);
        elementos.resultadoConsulta.innerHTML = '';

        if (!docNormalizado) {
            const badge = crearElemento('span', { clase: 'estado-badge no_encontrada' });
            badge.appendChild(crearElemento('i', { clase: 'fas fa-circle-info', atributos: { 'aria-hidden': 'true' } }));
            badge.appendChild(document.createTextNode('Campo vacío'));
            elementos.resultadoConsulta.append(
                badge,
                crearElemento('p', { clase: 'resultado-detalle', texto: 'Ingresa un número de documento para consultar el estado de tu inscripción.' })
            );
            elementos.resultadoConsulta.hidden = false;
            return;
        }

        const guardadas = leerSolicitudesGuardadas();
        const registro = guardadas[docNormalizado] || SOLICITUDES_DEMO[docNormalizado] || null;

        if (!registro) {
            const cfg = CONFIG_ESTADOS.no_encontrada;
            const badge = crearElemento('span', { clase: `estado-badge ${cfg.clase}` });
            badge.appendChild(crearElemento('i', { clase: `fas ${cfg.icono}`, atributos: { 'aria-hidden': 'true' } }));
            badge.appendChild(document.createTextNode(cfg.titulo));

            const titulo = crearElemento('p', { clase: 'resultado-titulo', texto: `Documento ${docNormalizado}` });
            const detalle = crearElemento('p', {
                clase: 'resultado-detalle',
                texto: 'No encontramos ninguna solicitud registrada con este número de documento. Verifica el número o completa el formulario.'
            });

            elementos.resultadoConsulta.append(badge, titulo, detalle);
            elementos.resultadoConsulta.hidden = false;
            return;
        }

        const cfg = CONFIG_ESTADOS[registro.estado] || CONFIG_ESTADOS.en_revision;
        const badge = crearElemento('span', { clase: `estado-badge ${cfg.clase}` });
        badge.appendChild(crearElemento('i', { clase: `fas ${cfg.icono}`, atributos: { 'aria-hidden': 'true' } }));
        badge.appendChild(document.createTextNode(cfg.titulo));

        const titulo = crearElemento('p', { clase: 'resultado-titulo', texto: registro.aspirante });
        const meta = crearElemento('p', {
            clase: 'resultado-meta',
            texto: `Radicado ${registro.radicado} · ${registro.sede} · ${registro.fecha}`
        });
        const detalle = crearElemento('p', { clase: 'resultado-detalle', texto: registro.observacion });

        // Barra visual de avance de los 3 pasos del proceso
        const pasos = crearElemento('div', { clase: 'resultado-pasos' });
        const etiquetasPasos = ['1. Recibida', '2. Revisión', '3. Matrícula'];
        etiquetasPasos.forEach((etiqueta, idx) => {
            const paso = crearElemento('div', { clase: `paso-estado-mini ${cfg.progreso[idx] || ''}`.trim() });
            paso.appendChild(crearElemento('span', { clase: 'punto', atributos: { 'aria-hidden': 'true' } }));
            paso.appendChild(crearElemento('span', { texto: etiqueta }));
            pasos.appendChild(paso);
        });

        elementos.resultadoConsulta.append(badge, titulo, meta, detalle, pasos);
        elementos.resultadoConsulta.hidden = false;
    };

    const renderizarRevisionSolicitud = () => {
        if (!elementos.resumenRevision) return;

        const obtenerValor = (idCampo) => document.getElementById(idCampo)?.value.trim() || '—';
        const obtenerEtiquetaDocumento = () => {
            const selector = document.getElementById('tipoDocumento');
            return selector?.selectedOptions?.[0]?.textContent.trim() || 'Documento';
        };
        const fechaNacimiento = obtenerValor('fechaNacimiento');
        const esMenor = document.querySelector('input[name="tipoAspirante"]:checked')?.value === 'menor';
        const datos = [
            { etiqueta: 'Nombres', valor: obtenerValor('nombres') },
            { etiqueta: 'Apellidos', valor: obtenerValor('apellidos') },
            { etiqueta: 'Tipo de documento', valor: obtenerEtiquetaDocumento() },
            { etiqueta: 'Número de documento', valor: obtenerValor('numeroDocumento') },
            { etiqueta: 'Fecha de nacimiento', valor: fechaNacimiento },
            { etiqueta: 'Teléfono', valor: obtenerValor('telefono') },
            { etiqueta: 'Correo electrónico', valor: obtenerValor('correo') },
            { etiqueta: 'Tipo de aspirante', valor: esMenor ? 'Menor de edad' : 'Adulto' },
            { etiqueta: 'Sede', valor: document.querySelector('input[name="sede"]:checked')?.value || 'Sede Tunja' }
        ];

        if (esMenor) {
            datos.push(
                { etiqueta: 'Acudiente', valor: obtenerValor('nombreAcudiente') },
                { etiqueta: 'Documento del acudiente', valor: obtenerValor('documentoAcudiente') },
                { etiqueta: 'Parentesco', valor: obtenerValor('parentescoAcudiente') },
                { etiqueta: 'Teléfono del acudiente', valor: obtenerValor('telefonoAcudiente') }
            );
        }

        Object.entries(REGLAS_DOCUMENTOS).forEach(([docKey, regla]) => {
            datos.push({
                etiqueta: regla.etiqueta,
                valor: estadoArchivos[docKey]?.archivo?.name || 'Sin adjuntar'
            });
        });

        elementos.resumenRevision.innerHTML = '';
        datos.forEach((dato) => {
            const fila = crearElemento('div', { clase: 'revision-dato' });
            fila.append(
                crearElemento('strong', { texto: dato.etiqueta }),
                crearElemento('span', { texto: dato.valor })
            );
            elementos.resumenRevision.appendChild(fila);
        });
    };

    // Abre la revisión final; no registra la solicitud hasta que se confirme
    const manejarEnvioFormulario = (evento) => {
        evento.preventDefault();
        if (!validarFormularioCompleto()) return;

        renderizarRevisionSolicitud();
        elementos.modalRevision.showModal();
        elementos.btnEditarSolicitud?.focus();
    };

    // Registra la solicitud una vez que el usuario confirma la revisión
    const registrarSolicitud = () => {
        const nombres = document.getElementById('nombres').value.trim();
        const apellidos = document.getElementById('apellidos').value.trim();
        const numeroDocumento = document.getElementById('numeroDocumento').value.trim();
        const docNormalizado = normalizarDocumento(numeroDocumento);
        const sede = document.querySelector('input[name="sede"]:checked')?.value || 'Sede Tunja';
        const radicado = `LMB-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
        const fechaHoy = new Intl.DateTimeFormat('es-CO', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        }).format(new Date());

        const nuevaSolicitud = {
            documento: numeroDocumento,
            documentoNormalizado: docNormalizado,
            radicado,
            aspirante: `${nombres} ${apellidos}`,
            sede,
            fecha: fechaHoy,
            estado: 'en_revision',
            observacion: 'Solicitud recibida con 4 documentos adjuntos. La Liga verificará tu información en 24 a 48 horas hábiles.'
        };

        guardarSolicitudLocal(nuevaSolicitud);
        ultimoDocumentoRadicado = docNormalizado;

        if (elementos.textoConfirmacion) {
            elementos.textoConfirmacion.textContent =
                `Hemos recibido tu inscripción para entrenar en ${sede}. Guarda tu número de radicado para consultar el avance en cualquier momento.`;
        }

        if (elementos.resumenConfirmacion) {
            elementos.resumenConfirmacion.innerHTML = '';
            const datosResumen = [
                { etiqueta: 'Radicado', valor: radicado },
                { etiqueta: 'Aspirante', valor: `${nombres} ${apellidos}` },
                { etiqueta: 'Documento', valor: numeroDocumento },
                { etiqueta: 'Estado inicial', valor: 'En revisión' }
            ];

            datosResumen.forEach((dato) => {
                const caja = crearElemento('div', { clase: 'resumen-dato' });
                caja.appendChild(crearElemento('strong', { texto: dato.etiqueta }));
                caja.appendChild(crearElemento('span', { texto: dato.valor }));
                elementos.resumenConfirmacion.appendChild(caja);
            });
        }

        if (elementos.formulario) elementos.formulario.hidden = true;
        if (elementos.cajaConfirmacion) {
            elementos.cajaConfirmacion.hidden = false;
            elementos.cajaConfirmacion.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    // Reinicia el formulario para registrar otro aspirante
    const reiniciarFormularioInscripcion = () => {
        if (!elementos.formulario) return;
        elementos.formulario.reset();
        actualizarFormatoDocumento();
        Object.keys(REGLAS_DOCUMENTOS).forEach((docKey) => limpiarDocumento(docKey));
        actualizarTipoAspirante('adulto');

        if (elementos.opcionesSede) {
            elementos.opcionesSede.querySelectorAll('.tarjeta-opcion').forEach((tarjeta, idx) => {
                const input = tarjeta.querySelector('input[type="radio"]');
                if (input) input.checked = idx === 0;
                tarjeta.classList.toggle('activa', idx === 0);
            });
        }

        elementos.formulario.querySelectorAll('.invalido').forEach((el) => el.classList.remove('invalido'));
        elementos.formulario.querySelectorAll('.mensaje-error').forEach((el) => {
            el.textContent = '';
            el.classList.remove('visible');
        });

        elementos.formulario.hidden = false;
        if (elementos.cajaConfirmacion) elementos.cajaConfirmacion.hidden = true;
    };

    // Eventos generales del módulo
    if (elementos.formulario) {
        elementos.formulario.addEventListener('submit', manejarEnvioFormulario);
    }

    if (elementos.btnEditarSolicitud && elementos.modalRevision) {
        elementos.btnEditarSolicitud.addEventListener('click', () => {
            elementos.modalRevision.close();
            document.getElementById('nombres')?.focus();
        });
    }

    if (elementos.btnConfirmarSolicitud && elementos.modalRevision) {
        elementos.btnConfirmarSolicitud.addEventListener('click', () => {
            elementos.modalRevision.close();
            registrarSolicitud();
        });
    }

    if (elementos.btnVerTerminos && elementos.cajaTerminos) {
        elementos.btnVerTerminos.addEventListener('click', () => {
            elementos.cajaTerminos.hidden = !elementos.cajaTerminos.hidden;
        });
    }

    if (elementos.btnConsultarRecien) {
        elementos.btnConsultarRecien.addEventListener('click', () => {
            if (elementos.documentoConsulta && ultimoDocumentoRadicado) {
                elementos.documentoConsulta.value = ultimoDocumentoRadicado;
                renderizarResultadoConsulta(ultimoDocumentoRadicado);
                elementos.resultadoConsulta?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        });
    }

    if (elementos.btnNuevaInscripcion) {
        elementos.btnNuevaInscripcion.addEventListener('click', reiniciarFormularioInscripcion);
    }

    if (elementos.formularioConsulta) {
        elementos.formularioConsulta.addEventListener('submit', (evento) => {
            evento.preventDefault();
            renderizarResultadoConsulta(elementos.documentoConsulta?.value || '');
        });
    }

    if (elementos.botonesPruebaEstados) {
        elementos.botonesPruebaEstados.querySelectorAll('.chip-ejemplo').forEach((boton) => {
            boton.addEventListener('click', () => {
                const docPrueba = boton.getAttribute('data-doc-prueba') || '';
                if (elementos.documentoConsulta) {
                    elementos.documentoConsulta.value = docPrueba;
                }
                renderizarResultadoConsulta(docPrueba);
            });
        });
    }

    // Inicialización automática de Inscripciones
    inicializarGruposRadio();
    inicializarZonasCarga();
    inicializarLimpiezaErrores();
    inicializarValidacionesIdentidad();
});
