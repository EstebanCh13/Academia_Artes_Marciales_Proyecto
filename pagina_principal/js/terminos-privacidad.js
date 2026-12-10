// Espera a que toda la estructura HTML esté lista antes de ejecutar el código legal
document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // Tarjetas de resumen rápido mostradas arriba de los documentos legales
    const RESUMEN_LEGAL = Object.freeze([
        {
            icono: 'fa-shield-halved',
            titulo: 'Uso Responsable',
            texto: 'Reglas claras para deportistas, acudientes, profesores y visitantes de las tres sedes afiliadas.'
        },
        {
            icono: 'fa-user-lock',
            titulo: 'Privacidad de Menores',
            texto: 'No publicamos datos sensibles ni información privada de estudiantes sin autorización expresa.'
        },
        {
            icono: 'fa-file-signature',
            titulo: 'Ley 1581 de 2012',
            texto: 'Cumplimiento de la normativa colombiana de protección de datos personales y derechos del titular.'
        }
    ]);

    // Catálogo completo de documentos legales disponibles en pestañas
    const DOCUMENTOS_LEGALES = Object.freeze({
        terminos: {
            id: 'terminos',
            etiqueta: 'Términos y Condiciones',
            icono: 'fa-scale-balanced',
            titulo: 'Términos y Condiciones de Uso y Participación',
            introduccion: 'El presente documento regula el acceso a la plataforma web de la Liga de Artes Marciales Mixtas de Boyacá y las condiciones aplicables a la inscripción, entrenamiento y participación en eventos oficiales en nuestras sedes de Tunja, Duitama y Sogamoso.',
            clausulas: [
                {
                    id: 'aceptacion-objeto',
                    numero: '01',
                    titulo: 'Aceptación y Objeto del Sitio',
                    texto: 'Al navegar en este portal, diligenciar formularios de inscripción o solicitar participación en competencias, el usuario acepta de manera libre y expresa estos Términos y Condiciones.',
                    puntos: [
                        'La plataforma tiene carácter informativo, deportivo e institucional para las academias afiliadas de la Liga MMA Boyacá.',
                        'El uso del sitio debe realizarse de forma lícita, respetuosa y veraz en todos los datos suministrados.'
                    ]
                },
                {
                    id: 'afiliacion-inscripciones',
                    numero: '02',
                    titulo: 'Afiliación, Sedes e Inscripciones',
                    texto: 'Las solicitudes enviadas mediante el formulario web constituyen un pre-registro sujeto a validación presencial por parte del coordinador o profesor responsable de cada sede.',
                    puntos: [
                        'El ingreso de menores de edad requiere obligatoriamente autorización escrita y documento del padre, madre o acudiente legal.',
                        'Cada academia afiliada (Tunja, Duitama y Sogamoso) administra sus horarios, cupos y planes de entrenamiento internos.'
                    ]
                },
                {
                    id: 'salud-riesgo-deportivo',
                    numero: '03',
                    titulo: 'Aptitud Física y Responsabilidad Deportiva',
                    texto: 'Las artes marciales mixtas, el grappling y el striking son deportes de contacto que exigen condición física adecuada y cumplimiento estricto de los protocolos de seguridad.',
                    puntos: [
                        'Todo aspirante y competidor debe contar con afiliación vigente a seguridad social (EPS) o póliza de accidentes deportivos.',
                        'Para torneos y veladas oficiales es obligatorio presentar certificado médico deportivo y asistir al pesaje y chequeo previo.'
                    ]
                },
                {
                    id: 'conducta-juego-limpio',
                    numero: '04',
                    titulo: 'Código de Conducta y Juego Limpio',
                    texto: 'La Liga promueve la disciplina, el respeto y la convivencia pacífica dentro y fuera del tatami u octágono.',
                    puntos: [
                        'Está prohibido el uso de técnicas aprendidas en la Liga para actos de violencia fuera del ámbito deportivo.',
                        'Cualquier falta grave contra árbitros, rivales, profesores o compañeros podrá acarrear suspensión temporal o definitiva.'
                    ]
                },
                {
                    id: 'derechos-imagen',
                    numero: '05',
                    titulo: 'Derechos de Imagen en Eventos Oficiales',
                    texto: 'Durante entrenamientos abiertos, seminarios y torneos oficiales se realizan registros fotográficos y audiovisuales con fines informativos y de promoción deportiva.',
                    puntos: [
                        'La publicación de material de menores de edad se realiza únicamente con consentimiento previo del acudiente autorizado.',
                        'Los titulares pueden solicitar el retiro de una fotografía específica escribiendo al correo oficial de la Liga.'
                    ]
                },
                {
                    id: 'propiedad-intelectual',
                    numero: '06',
                    titulo: 'Propiedad Intelectual',
                    texto: 'Los logotipos, emblemas, reglamentos, diseños gráficos, textos y material multimedia publicados en este portal pertenecen a la Liga MMA Boyacá o a sus aliados autorizados.',
                    puntos: [
                        'No está permitida la reproducción comercial ni la alteración de la identidad visual de la Liga sin autorización escrita.'
                    ]
                },
                {
                    id: 'modificaciones-jurisdiccion',
                    numero: '07',
                    titulo: 'Modificaciones y Jurisdicción',
                    texto: 'La Liga podrá actualizar estos términos cuando se modifiquen sus reglamentos internos o las normas deportivas nacionales. Cualquier controversia se regirá por las leyes de la República de Colombia, con domicilio principal en Tunja, Boyacá.',
                    puntos: [
                        'Las actualizaciones entran en vigencia desde su publicación en esta misma sección.'
                    ]
                }
            ]
        },
        privacidad: {
            id: 'privacidad',
            etiqueta: 'Política de Privacidad',
            icono: 'fa-user-shield',
            titulo: 'Política de Tratamiento de Datos Personales',
            introduccion: 'En cumplimiento de la Ley Estatutaria 1581 de 2012 y el Decreto 1377 de 2013 de Colombia, la Liga de Artes Marciales Mixtas de Boyacá informa a deportistas, acudientes, entrenadores y usuarios las reglas bajo las cuales recolecta, almacena y protege su información personal.',
            clausulas: [
                {
                    id: 'responsable-tratamiento',
                    numero: '01',
                    titulo: 'Responsable del Tratamiento',
                    texto: 'El responsable directo de las bases de datos institucionales es la Liga de Artes Marciales Mixtas de Boyacá, con domicilio principal en la Cra. 10 #20-45, Tunja, Boyacá.',
                    puntos: [
                        'Correo oficial para asuntos de privacidad: contacto@ligammaboyaca.co',
                        'Teléfono de atención institucional: +57 310 456 7890'
                    ]
                },
                {
                    id: 'datos-recolectados',
                    numero: '02',
                    titulo: 'Datos Personales Recolectados',
                    texto: 'La Liga solicita únicamente la información estrictamente necesaria para gestionar procesos de inscripción, control competitivo y comunicación con sus integrantes.',
                    puntos: [
                        'Datos de identificación y contacto: nombre completo, correo electrónico, teléfono y sede de preferencia.',
                        'Datos deportivos para competidores: categoría de edad, división de peso, grado, récord competitivo y academia.'
                    ]
                },
                {
                    id: 'privacidad-estudiantes',
                    numero: '03',
                    titulo: 'Privacidad de Estudiantes y Menores de Edad',
                    texto: 'La protección de niños, niñas y adolescentes es prioritaria dentro de la Liga conforme al artículo 7 de la Ley 1581 de 2012.',
                    puntos: [
                        'El sitio público jamás expone direcciones de residencia, teléfonos personales, documentos de identidad ni datos médicos de estudiantes.',
                        'En los perfiles públicos de ranking solo se muestran datos deportivos autorizados (nombre deportivo, sede, categoría y resultados).'
                    ]
                },
                {
                    id: 'finalidades-tratamiento',
                    numero: '04',
                    titulo: 'Finalidades del Tratamiento',
                    texto: 'Los datos personales proporcionados serán utilizados exclusivamente para fines legítimos relacionados con la actividad deportiva de la Liga.',
                    puntos: [
                        'Gestionar solicitudes de inscripción a las sedes de Tunja, Duitama y Sogamoso.',
                        'Organizar llaves de torneos, pesajes oficiales, rankings departamentales y seguros deportivos.',
                        'Enviar citaciones, horarios de entrenamiento, resultados oficiales y comunicados de eventos.'
                    ]
                },
                {
                    id: 'derechos-titulares',
                    numero: '05',
                    titulo: 'Derechos de los Titulares (ARCO)',
                    texto: 'Todo titular de datos personales tiene derecho a mantener el control total sobre su información registrada ante la Liga.',
                    puntos: [
                        'Conocer, actualizar y rectificar sus datos personales frente a información parcial, inexacta o incompleta.',
                        'Solicitar prueba de la autorización otorgada y revocarla o pedir la supresión del dato cuando sea procedente.',
                        'Presentar consultas o reclamos gratuitos ante la Liga y, en última instancia, ante la Superintendencia de Industria y Comercio.'
                    ]
                },
                {
                    id: 'seguridad-conservacion',
                    numero: '06',
                    titulo: 'Seguridad y Conservación de la Información',
                    texto: 'Implementamos medidas técnicas y administrativas razonables para evitar pérdida, adulteración, consulta o acceso no autorizado a la información.',
                    puntos: [
                        'Los datos se conservan únicamente durante el tiempo necesario para cumplir las finalidades deportivas y obligaciones legales vigentes.',
                        'La Liga no vende, alquila ni cede bases de datos personales a terceros con fines comerciales.'
                    ]
                },
                {
                    id: 'procedimiento-pqr',
                    numero: '07',
                    titulo: 'Canales para Consultas y Reclamos',
                    texto: 'Para ejercer cualquiera de sus derechos de actualización, rectificación o supresión de datos, el titular o su representante legal puede enviar una solicitud formal.',
                    puntos: [
                        'Enviar mensaje a contacto@ligammaboyaca.co indicando nombre completo, documento y descripción clara de la solicitud.',
                        'Las consultas serán atendidas en un plazo máximo de diez (10) días hábiles y los reclamos en quince (15) días hábiles.'
                    ]
                }
            ]
        }
    });

    // Referencias a los elementos HTML donde se inyecta el contenido automáticamente
    const elementos = {
        resumenCuadricula: document.getElementById('legalResumenCuadricula'),
        tabsContenedor: document.getElementById('legalTabs'),
        buscador: document.getElementById('buscadorLegal'),
        botonImprimir: document.getElementById('botonImprimirLegal'),
        tituloIndice: document.getElementById('tituloIndiceLegal'),
        indiceLista: document.getElementById('indiceLegal'),
        encabezadoDocumento: document.getElementById('encabezadoDocumentoLegal'),
        listaClausulas: document.getElementById('listaClausulasLegales'),
        sinResultados: document.getElementById('legalSinResultados'),
        botonLimpiarBusqueda: document.getElementById('botonLimpiarBusqueda')
    };

    // Estado interno para controlar la pestaña abierta y el texto buscado
    const estado = {
        documentoActivo: 'terminos',
        terminoBusqueda: ''
    };

    // Función auxiliar reutilizable para crear etiquetas HTML limpias sin usar innerHTML complejo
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

    // Dibuja las tres tarjetas de resumen institucional en la parte superior
    const renderizarResumen = () => {
        if (!elementos.resumenCuadricula) return;
        elementos.resumenCuadricula.innerHTML = '';

        const fragmento = document.createDocumentFragment();
        RESUMEN_LEGAL.forEach((item) => {
            const tarjeta = crearElemento('article', { clase: 'resumen-tarjeta' });
            const cabecera = crearElemento('div', { clase: 'resumen-cabecera' });
            cabecera.appendChild(crearElemento('i', { clase: `fas ${item.icono}`, atributos: { 'aria-hidden': 'true' } }));
            cabecera.appendChild(crearElemento('h3', { texto: item.titulo }));

            tarjeta.appendChild(cabecera);
            tarjeta.appendChild(crearElemento('p', { texto: item.texto }));
            fragmento.appendChild(tarjeta);
        });

        elementos.resumenCuadricula.appendChild(fragmento);
    };

    // Genera las pestañas superiores para alternar entre Términos y Política de Privacidad
    const renderizarTabs = () => {
        if (!elementos.tabsContenedor) return;
        elementos.tabsContenedor.innerHTML = '';

        Object.values(DOCUMENTOS_LEGALES).forEach((doc) => {
            const esActivo = estado.documentoActivo === doc.id;
            const boton = crearElemento('button', {
                clase: `legal-tab-boton${esActivo ? ' activo' : ''}`,
                atributos: {
                    type: 'button',
                    role: 'tab',
                    'data-doc': doc.id,
                    'aria-selected': String(esActivo)
                }
            });

            boton.appendChild(crearElemento('i', { clase: `fas ${doc.icono}`, atributos: { 'aria-hidden': 'true' } }));
            boton.appendChild(document.createTextNode(doc.etiqueta));
            boton.addEventListener('click', () => cambiarDocumento(doc.id, true));
            elementos.tabsContenedor.appendChild(boton);
        });
    };

    // Cambia el documento legal visible y actualiza la URL sin recargar la página
    const cambiarDocumento = (docId, actualizarHash = false) => {
        if (!DOCUMENTOS_LEGALES[docId]) return;
        estado.documentoActivo = docId;

        if (actualizarHash && window.history?.replaceState) {
            window.history.replaceState(null, '', `#${docId}`);
        }

        renderizarTabs();
        renderizarDocumento();
    };

    // Filtra y renderiza el encabezado, el índice lateral y las cláusulas del documento activo
    const renderizarDocumento = () => {
        const documento = DOCUMENTOS_LEGALES[estado.documentoActivo];
        if (!documento) return;

        // Actualiza el encabezado introductorio del documento seleccionado
        if (elementos.encabezadoDocumento) {
            elementos.encabezadoDocumento.innerHTML = '';
            elementos.encabezadoDocumento.appendChild(crearElemento('h2', { texto: documento.titulo }));
            elementos.encabezadoDocumento.appendChild(crearElemento('p', { texto: documento.introduccion }));
        }

        // Actualiza el título del índice lateral
        if (elementos.tituloIndice) {
            elementos.tituloIndice.textContent = documento.etiqueta.toUpperCase();
        }

        const termino = estado.terminoBusqueda.trim().toLowerCase();
        const clausulasFiltradas = documento.clausulas.filter((clausula) => {
            if (!termino) return true;
            const textoCompleto = `${clausula.titulo} ${clausula.texto} ${clausula.puntos.join(' ')}`.toLowerCase();
            return textoCompleto.includes(termino);
        });

        // Construye el índice lateral con enlaces suaves hacia cada cláusula visible
        if (elementos.indiceLista) {
            elementos.indiceLista.innerHTML = '';
            const fragmentoIndice = document.createDocumentFragment();

            clausulasFiltradas.forEach((clausula, indice) => {
                const enlace = crearElemento('a', {
                    clase: `legal-indice-enlace${indice === 0 ? ' activo' : ''}`,
                    texto: `${clausula.numero}. ${clausula.titulo}`,
                    atributos: { href: `#clausula-${clausula.id}` }
                });

                enlace.addEventListener('click', (evento) => {
                    evento.preventDefault();
                    const destino = document.getElementById(`clausula-${clausula.id}`);
                    if (destino) {
                        destino.scrollIntoView({ behavior: 'smooth' });
                        marcarEnlaceIndiceActivo(clausula.id);
                    }
                });

                fragmentoIndice.appendChild(enlace);
            });

            elementos.indiceLista.appendChild(fragmentoIndice);
        }

        // Renderiza las tarjetas de cláusulas o el aviso cuando no hay coincidencias
        if (!elementos.listaClausulas || !elementos.sinResultados) return;
        elementos.listaClausulas.innerHTML = '';

        if (clausulasFiltradas.length === 0) {
            elementos.sinResultados.classList.remove('oculto');
            return;
        }

        elementos.sinResultados.classList.add('oculto');
        const fragmentoClausulas = document.createDocumentFragment();

        clausulasFiltradas.forEach((clausula) => {
            const tarjeta = crearElemento('article', {
                clase: 'clausula-tarjeta',
                atributos: { id: `clausula-${clausula.id}` }
            });

            const cabecera = crearElemento('div', { clase: 'clausula-cabecera' });
            cabecera.appendChild(crearElemento('span', { clase: 'clausula-numero', texto: clausula.numero }));
            cabecera.appendChild(crearElemento('h3', { clase: 'clausula-titulo', texto: clausula.titulo }));

            tarjeta.appendChild(cabecera);
            tarjeta.appendChild(crearElemento('p', { clase: 'clausula-texto', texto: clausula.texto }));

            if (clausula.puntos.length > 0) {
                const listaPuntos = crearElemento('ul', { clase: 'clausula-puntos' });
                clausula.puntos.forEach((punto) => {
                    const li = crearElemento('li');
                    li.appendChild(crearElemento('i', { clase: 'fas fa-check-circle', atributos: { 'aria-hidden': 'true' } }));
                    li.appendChild(document.createTextNode(punto));
                    listaPuntos.appendChild(li);
                });
                tarjeta.appendChild(listaPuntos);
            }

            fragmentoClausulas.appendChild(tarjeta);
        });

        elementos.listaClausulas.appendChild(fragmentoClausulas);
    };

    // Marca en el índice lateral cuál cláusula está leyendo el usuario
    const marcarEnlaceIndiceActivo = (clausulaId) => {
        if (!elementos.indiceLista) return;
        elementos.indiceLista.querySelectorAll('.legal-indice-enlace').forEach((enlace) => {
            const coincide = enlace.getAttribute('href') === `#clausula-${clausulaId}`;
            enlace.classList.toggle('activo', coincide);
        });
    };

    // Detecta automáticamente el #terminos o #privacidad de la URL al abrir la página
    const sincronizarDesdeHash = () => {
        const hash = window.location.hash.replace('#', '').toLowerCase();
        if (hash === 'privacidad' || hash === 'terminos') {
            estado.documentoActivo = hash;
        }
    };

    // Escucha lo que el usuario escribe en el buscador para filtrar en tiempo real
    if (elementos.buscador) {
        elementos.buscador.addEventListener('input', (evento) => {
            estado.terminoBusqueda = evento.target.value;
            renderizarDocumento();
        });
    }

    // Limpia el buscador cuando se presiona el botón de restablecer búsqueda
    if (elementos.botonLimpiarBusqueda) {
        elementos.botonLimpiarBusqueda.addEventListener('click', () => {
            estado.terminoBusqueda = '';
            if (elementos.buscador) elementos.buscador.value = '';
            renderizarDocumento();
        });
    }

    // Abre el diálogo de impresión del navegador para imprimir o guardar en PDF
    if (elementos.botonImprimir) {
        elementos.botonImprimir.addEventListener('click', () => window.print());
    }

    // Actualiza la pestaña activa si el usuario hace clic en los enlaces legales del footer en la misma página
    window.addEventListener('hashchange', () => {
        const hash = window.location.hash.replace('#', '').toLowerCase();
        if (DOCUMENTOS_LEGALES[hash]) {
            cambiarDocumento(hash, false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });

    // Inicialización automática de la página legal
    sincronizarDesdeHash();
    renderizarResumen();
    renderizarTabs();
    renderizarDocumento();
});
