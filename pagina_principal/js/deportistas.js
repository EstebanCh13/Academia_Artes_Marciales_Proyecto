// Módulo automatizado para el apartado de Deportistas Destacados - Liga de MMA de Boyacá.Gestiona el catálogo de atletas, filtros por división de peso, búsqueda en vivo y ventana modal con ficha técnica y navegación entre perfiles.

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    // Categorías oficiales del filtro superior en el mismo orden institucional.
    const CATEGORIAS_FILTRO = Object.freeze([
        { id: 'todos', etiqueta: 'Todos' },
        { id: 'pluma', etiqueta: 'Pluma' },
        { id: 'ligero', etiqueta: 'Ligero' },
        { id: 'medio', etiqueta: 'Medio' },
        { id: 'pesado', etiqueta: 'Pesado' },
        { id: 'femenino', etiqueta: 'Femenino' }
    ]);

    // Catálogo centralizado de deportistas destacados de la Liga. Agregar un nuevo atleta aquí actualiza automáticamente tarjetas, filtros y conteos.
    const DEPORTISTAS_DESTACADOS = Object.freeze([
        {
            id: 'andres-rojas',
            nombre: 'Andrés “El Puma” Rojas',
            divisionId: 'ligero',
            etiquetaPeso: 'PESO LIGERO · 70 KG',
            sede: 'Sede Tunja',
            imagen: '../img/deportista-andres.svg',
            imagenAlt: 'Retrato deportivo de Andrés El Puma Rojas',
            victorias: 12,
            derrotas: 2,
            empates: 0,
            finalizaciones: '8 KO/TKO',
            logroPrincipal: 'Campeón departamental 2024',
            resena: 'Debutó en 2019 en Tunja. 8 victorias por nocaut.',
            biografia: 'Referente del equipo competitivo de Tunja. Combina boxeo de presión con transiciones rápidas hacia el derribo en el octágono.',
            especialidades: ['MMA', 'Boxeo técnico', 'Striking de presión', 'Control de jaula'],
            logrosDetalle: [
                'Campeón departamental peso ligero (2024)',
                '8 triunfos definidos por nocaut técnico',
                'Integrante selección Boyacá desde 2021'
            ]
        },
        {
            id: 'valentina-cardenas',
            nombre: 'Valentina “La Fiera” Cárdenas',
            divisionId: 'femenino',
            etiquetaPeso: 'PESO PAJA · 52 KG',
            sede: 'Sede Duitama',
            imagen: '../img/deportista-valentina.svg',
            imagenAlt: 'Retrato deportivo de Valentina La Fiera Cárdenas',
            victorias: 9,
            derrotas: 1,
            empates: 0,
            finalizaciones: '5 Sumisiones',
            logroPrincipal: 'Oro Juegos Nacionales Juveniles 2023',
            resena: 'Invicta en 2023. Sede Duitama.',
            biografia: 'Formada en la Sede Duitama con base sólida en Jiu-jitsu brasileño y transiciones veloces desde la guardia.',
            especialidades: ['Jiu-jitsu brasileño', 'Grappling No-Gi', 'MMA femenino', 'Defensa de derribo'],
            logrosDetalle: [
                'Medalla de oro Juegos Nacionales Juveniles (2023)',
                'Temporada invicta en competencias oficiales 2023',
                'Mejor sumisión de la velada interligas Boyacá'
            ]
        },
        {
            id: 'camilo-pinzon',
            nombre: 'Camilo Pinzón',
            divisionId: 'pesado',
            etiquetaPeso: 'PESO PESADO · 105 KG',
            sede: 'Sede Sogamoso',
            imagen: '../img/deportista-camilo.svg',
            imagenAlt: 'Retrato deportivo de Camilo Pinzón',
            victorias: 10,
            derrotas: 3,
            empates: 0,
            finalizaciones: '7 KO/TKO',
            logroPrincipal: 'Cinturón pesado de la Liga 2024',
            resena: 'Cuatro años en el equipo competitivo de Sogamoso.',
            biografia: 'Atleta de gran potencia física en la provincia de Sugamuxi, especializado en lucha de contacto y golpeo pesado.',
            especialidades: ['Lucha olímpica', 'Striking pesado', 'Ground and pound', 'Acondicionamiento'],
            logrosDetalle: [
                'Cinturón oficial peso pesado de la Liga (2024)',
                '4 años consecutivos en el equipo élite de Sogamoso',
                '7 victorias antes del límite reglamentario'
            ]
        },
        {
            id: 'juan-esteban-mesa',
            nombre: 'Juan Esteban Mesa',
            divisionId: 'pluma',
            etiquetaPeso: 'PESO PLUMA · 66 KG',
            sede: 'Sede Tunja',
            imagen: '../img/deportista-juan.svg',
            imagenAlt: 'Retrato deportivo de Juan Esteban Mesa',
            victorias: 5,
            derrotas: 0,
            empates: 0,
            finalizaciones: '3 Finalizaciones',
            logroPrincipal: 'Revelación del año 2025',
            resena: 'Inició en la sede infantil de Chiquinquirá.',
            biografia: 'Joven promesa invicta de la división pluma, destacado por su ritmo cardiovascular, desplazamientos laterales y lectura táctica.',
            especialidades: ['MMA integral', 'Kickboxing', 'Desplazamiento', 'Transiciones rápidas'],
            logrosDetalle: [
                'Premio Revelación del Año Liga MMA Boyacá (2025)',
                'Récord invicto en sus primeras 5 presentaciones',
                'Proceso formativo juvenil avalado por la Liga'
            ]
        },
        {
            id: 'daniela-vargas',
            nombre: 'Daniela Vargas',
            divisionId: 'femenino',
            etiquetaPeso: 'PESO GALLO · 61 KG',
            sede: 'Sede Duitama',
            imagen: '../img/deportista-daniela.svg',
            imagenAlt: 'Retrato deportivo de Daniela Vargas',
            victorias: 8,
            derrotas: 2,
            empates: 0,
            finalizaciones: '4 Sumisiones',
            logroPrincipal: 'Subcampeona nacional 2024',
            resena: 'Ex campeona de lucha olímpica departamental.',
            biografia: 'Especialista en control posicional y derribos de alto porcentaje, representando con disciplina a la rama femenina boyacense.',
            especialidades: ['Lucha olímpica', 'Control superior', 'Muay Thai clinch', 'MMA femenino'],
            logrosDetalle: [
                'Subcampeona nacional peso gallo femenino (2024)',
                'Ex campeona departamental de lucha olímpica',
                'Finalista Open Nacional de Artes Marciales Mixtas'
            ]
        },
        {
            id: 'wilmer-baron',
            nombre: 'Wilmer Barón',
            divisionId: 'medio',
            etiquetaPeso: 'PESO MEDIO · 84 KG',
            sede: 'Sede Sogamoso',
            imagen: '../img/deportista-wilmer.svg',
            imagenAlt: 'Retrato deportivo de Wilmer Barón',
            victorias: 15,
            derrotas: 4,
            empates: 0,
            finalizaciones: '11 Finalizaciones',
            logroPrincipal: '3 defensas del título medio',
            resena: 'Veterano de la Liga con 10 años de trayectoria.',
            biografia: 'Uno de los peleadores más experimentados de Boyacá, referente de constancia competitiva y mentor de nuevas generaciones.',
            especialidades: ['MMA veterano', 'Muay Thai', 'Sumisiones', 'Estrategia a 3 asaltos'],
            logrosDetalle: [
                '3 defensas exitosas del título peso medio',
                '10 años de trayectoria ininterrumpida en la Liga',
                'Más de 10 combates finalizados por KO o sumisión'
            ]
        }
    ]);

    // Referencias del DOM
    const elementos = {
        filtrosDivision: document.getElementById('filtrosDivision'),
        buscador: document.getElementById('buscadorDeportista'),
        conteo: document.getElementById('conteoDeportistas'),
        cuadricula: document.getElementById('cuadriculaDeportistas'),
        estadoVacio: document.getElementById('estadoVacioDeportistas'),
        botonLimpiar: document.getElementById('botonLimpiarDeportistas'),
        modal: document.getElementById('modalDeportista'),
        cerrarModal: document.getElementById('cerrarModalDeportista'),
        modalImagen: document.getElementById('modalDeportistaImagen'),
        modalCategoria: document.getElementById('modalDeportistaCategoria'),
        modalSede: document.getElementById('modalDeportistaSede'),
        modalNombre: document.getElementById('modalDeportistaNombre'),
        modalLogro: document.getElementById('modalDeportistaLogro'),
        modalBio: document.getElementById('modalDeportistaBio'),
        modalEstadisticas: document.getElementById('modalDeportistaEstadisticas'),
        modalEspecialidades: document.getElementById('modalDeportistaEspecialidades'),
        modalListaLogros: document.getElementById('modalDeportistaListaLogros'),
        modalBtnAnterior: document.getElementById('modalBtnAnterior'),
        modalBtnSiguiente: document.getElementById('modalBtnSiguiente')
    };

    const estado = {
        divisionActiva: 'todos',
        textoBusqueda: '',
        deportistasVisibles: [...DEPORTISTAS_DESTACADOS],
        deportistaModalId: null
    };

    // Crea un elemento HTML de forma segura y concisa.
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

    // Normaliza cadenas para búsqueda insensible a tildes y mayúsculas.
    const normalizarTexto = (texto) =>
        String(texto || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');

    // Calcula el porcentaje de efectividad de victorias sobre peleas totales.
    const calcularEfectividad = ({ victorias, derrotas, empates }) => {
        const total = victorias + derrotas + empates;
        if (total <= 0) return '0%';
        return `${Math.round((victorias / total) * 100)}%`;
    };

    // Genera los botones del filtro de categorías.
    const inicializarFiltros = () => {
        if (!elementos.filtrosDivision) return;
        elementos.filtrosDivision.innerHTML = '';

        CATEGORIAS_FILTRO.forEach((categoria) => {
            const boton = crearElemento('button', {
                clase: `filtro-division-boton${estado.divisionActiva === categoria.id ? ' activo' : ''}`,
                texto: categoria.etiqueta,
                atributos: {
                    type: 'button',
                    role: 'tab',
                    'data-division': categoria.id,
                    'aria-selected': String(estado.divisionActiva === categoria.id)
                }
            });

            boton.addEventListener('click', () => {
                estado.divisionActiva = categoria.id;
                actualizarEstadoBotonesDivision();
                renderizarDeportistas();
            });

            elementos.filtrosDivision.appendChild(boton);
        });
    };

    const actualizarEstadoBotonesDivision = () => {
        if (!elementos.filtrosDivision) return;
        elementos.filtrosDivision.querySelectorAll('.filtro-division-boton').forEach((boton) => {
            const activo = boton.getAttribute('data-division') === estado.divisionActiva;
            boton.classList.toggle('activo', activo);
            boton.setAttribute('aria-selected', String(activo));
        });
    };

    // Construye la tarjeta individual de un deportista respetando la estética institucional.
    const construirTarjetaDeportista = (deportista) => {
        const tarjeta = crearElemento('article', {
            clase: 'tarjeta-deportista',
            atributos: { 'data-deportista-id': deportista.id }
        });

        // 1. Cabecera fotográfica con categoría, medalla y nombre superpuesto
        const cabecera = crearElemento('div', { clase: 'deportista-cabecera-foto' });

        const imagen = crearElemento('img', {
            atributos: {
                src: deportista.imagen,
                alt: deportista.imagenAlt,
                loading: 'lazy'
            }
        });

        imagen.addEventListener('error', () => {
            imagen.remove();
            const respaldo = crearElemento('div', { clase: 'deportista-respaldo-foto' });
            respaldo.appendChild(crearElemento('i', { clase: 'fas fa-user-ninja', atributos: { 'aria-hidden': 'true' } }));
            cabecera.insertBefore(respaldo, cabecera.firstChild);
        });

        const etiquetaPeso = crearElemento('span', {
            clase: 'deportista-etiqueta-peso',
            texto: deportista.etiquetaPeso
        });

        const insigniaMedalla = crearElemento('span', {
            clase: 'deportista-insignia-medalla',
            atributos: { title: deportista.logroPrincipal, 'aria-hidden': 'true' }
        });
        insigniaMedalla.appendChild(crearElemento('i', { clase: 'fas fa-medal' }));

        const nombreSuperpuesto = crearElemento('h3', {
            clase: 'deportista-nombre-superpuesto',
            texto: deportista.nombre
        });

        cabecera.append(imagen, etiquetaPeso, insigniaMedalla, nombreSuperpuesto);

        // 2. Cuerpo blanco con récord, logro, reseña y acción
        const cuerpo = crearElemento('div', { clase: 'deportista-cuerpo' });

        const cajaRecord = crearElemento('div', { clase: 'deportista-record-caja' });
        const columnasRecord = [
            { valor: deportista.victorias, etiqueta: 'Victorias', clase: 'victorias' },
            { valor: deportista.derrotas, etiqueta: 'Derrotas', clase: 'derrotas' },
            { valor: deportista.empates, etiqueta: 'Empates', clase: 'empates' }
        ];

        columnasRecord.forEach((col) => {
            const columna = crearElemento('div', { clase: 'record-columna' });
            columna.appendChild(crearElemento('span', {
                clase: `record-numero ${col.clase}`,
                texto: String(col.valor)
            }));
            columna.appendChild(crearElemento('span', {
                clase: 'record-etiqueta',
                texto: col.etiqueta
            }));
            cajaRecord.appendChild(columna);
        });

        const logro = crearElemento('p', { clase: 'deportista-logro' });
        logro.appendChild(crearElemento('i', { clase: 'fas fa-trophy', atributos: { 'aria-hidden': 'true' } }));
        logro.appendChild(document.createTextNode(deportista.logroPrincipal));

        const resena = crearElemento('p', {
            clase: 'deportista-resena',
            texto: deportista.resena
        });

        const botonPerfil = crearElemento('button', {
            clase: 'boton-ver-perfil',
            atributos: { type: 'button' }
        });
        botonPerfil.appendChild(document.createTextNode('Ver perfil '));
        botonPerfil.appendChild(crearElemento('i', { clase: 'fas fa-arrow-right', atributos: { 'aria-hidden': 'true' } }));
        botonPerfil.addEventListener('click', () => abrirModalDeportista(deportista.id));

        cuerpo.append(cajaRecord, logro, resena, botonPerfil);
        tarjeta.append(cabecera, cuerpo);

        return tarjeta;
    };

    // Filtra y renderiza la cuadrícula de deportistas.
    const renderizarDeportistas = () => {
        if (!elementos.cuadricula) return;

        const consulta = normalizarTexto(estado.textoBusqueda.trim());

        estado.deportistasVisibles = DEPORTISTAS_DESTACADOS.filter((deportista) => {
            const coincideDivision =
                estado.divisionActiva === 'todos' || deportista.divisionId === estado.divisionActiva;

            if (!coincideDivision) return false;
            if (!consulta) return true;

            const textoIndexado = normalizarTexto([
                deportista.nombre,
                deportista.etiquetaPeso,
                deportista.sede,
                deportista.logroPrincipal,
                deportista.resena
            ].join(' '));

            return textoIndexado.includes(consulta);
        });

        elementos.cuadricula.innerHTML = '';

        if (elementos.conteo) {
            elementos.conteo.textContent = `Mostrando ${estado.deportistasVisibles.length} de ${DEPORTISTAS_DESTACADOS.length} deportistas`;
        }

        if (estado.deportistasVisibles.length === 0) {
            if (elementos.estadoVacio) elementos.estadoVacio.hidden = false;
            return;
        }

        if (elementos.estadoVacio) elementos.estadoVacio.hidden = true;

        const fragmento = document.createDocumentFragment();
        estado.deportistasVisibles.forEach((deportista) => {
            fragmento.appendChild(construirTarjetaDeportista(deportista));
        });
        elementos.cuadricula.appendChild(fragmento);
    };

    // Rellena y abre la ventana modal con el perfil completo del deportista.
    const abrirModalDeportista = (deportistaId) => {
        const deportista = DEPORTISTAS_DESTACADOS.find((item) => item.id === deportistaId);
        if (!deportista || !elementos.modal) return;

        estado.deportistaModalId = deportista.id;

        if (elementos.modalImagen) {
            elementos.modalImagen.src = deportista.imagen;
            elementos.modalImagen.alt = deportista.imagenAlt;
        }
        if (elementos.modalCategoria) elementos.modalCategoria.textContent = deportista.etiquetaPeso;
        if (elementos.modalSede) elementos.modalSede.textContent = deportista.sede;
        if (elementos.modalNombre) elementos.modalNombre.textContent = deportista.nombre;
        if (elementos.modalLogro) elementos.modalLogro.textContent = deportista.logroPrincipal;
        if (elementos.modalBio) elementos.modalBio.textContent = deportista.biografia;

        if (elementos.modalEstadisticas) {
            elementos.modalEstadisticas.innerHTML = '';
            const metricas = [
                {
                    valor: `${deportista.victorias}-${deportista.derrotas}-${deportista.empates}`,
                    etiqueta: 'Récord oficial',
                    clase: 'verde'
                },
                {
                    valor: calcularEfectividad(deportista),
                    etiqueta: 'Efectividad',
                    clase: 'verde'
                },
                {
                    valor: deportista.finalizaciones,
                    etiqueta: 'Definiciones',
                    clase: ''
                },
                {
                    valor: deportista.sede.replace('Sede ', ''),
                    etiqueta: 'Sede base',
                    clase: ''
                }
            ];

            metricas.forEach((metrica) => {
                const caja = crearElemento('div', { clase: 'stat-modal-caja' });
                caja.appendChild(crearElemento('span', {
                    clase: `stat-modal-valor ${metrica.clase}`.trim(),
                    texto: metrica.valor
                }));
                caja.appendChild(crearElemento('span', {
                    clase: 'stat-modal-etiqueta',
                    texto: metrica.etiqueta
                }));
                elementos.modalEstadisticas.appendChild(caja);
            });
        }

        if (elementos.modalEspecialidades) {
            elementos.modalEspecialidades.innerHTML = '';
            deportista.especialidades.forEach((esp) => {
                elementos.modalEspecialidades.appendChild(crearElemento('span', {
                    clase: 'especialidad-pill',
                    texto: esp
                }));
            });
        }

        if (elementos.modalListaLogros) {
            elementos.modalListaLogros.innerHTML = '';
            deportista.logrosDetalle.forEach((itemLogro) => {
                const li = crearElemento('li');
                li.appendChild(crearElemento('i', { clase: 'fas fa-check-circle', atributos: { 'aria-hidden': 'true' } }));
                li.appendChild(document.createTextNode(itemLogro));
                elementos.modalListaLogros.appendChild(li);
            });
        }

        const totalVisibles = estado.deportistasVisibles.length;
        if (elementos.modalBtnAnterior) elementos.modalBtnAnterior.disabled = totalVisibles <= 1;
        if (elementos.modalBtnSiguiente) elementos.modalBtnSiguiente.disabled = totalVisibles <= 1;

        elementos.modal.classList.add('activa');
        document.body.style.overflow = 'hidden';
    };

    const cerrarModalDeportista = () => {
        if (!elementos.modal) return;
        elementos.modal.classList.remove('activa');
        document.body.style.overflow = '';
    };

    // Cambia al perfil anterior o siguiente dentro de los resultados visibles.
    const navegarPerfil = (direccion) => {
        const lista = estado.deportistasVisibles;
        if (lista.length <= 1) return;
        const indiceActual = lista.findIndex((item) => item.id === estado.deportistaModalId);
        const indiceBase = indiceActual === -1 ? 0 : indiceActual;
        const siguienteIndice = (indiceBase + direccion + lista.length) % lista.length;
        abrirModalDeportista(lista[siguienteIndice].id);
    };

    // Eventos de búsqueda, limpieza y modal
    if (elementos.buscador) {
        elementos.buscador.addEventListener('input', (evento) => {
            estado.textoBusqueda = evento.target.value;
            renderizarDeportistas();
        });
    }

    if (elementos.botonLimpiar) {
        elementos.botonLimpiar.addEventListener('click', () => {
            estado.divisionActiva = 'todos';
            estado.textoBusqueda = '';
            if (elementos.buscador) elementos.buscador.value = '';
            actualizarEstadoBotonesDivision();
            renderizarDeportistas();
        });
    }

    if (elementos.cerrarModal) {
        elementos.cerrarModal.addEventListener('click', cerrarModalDeportista);
    }

    if (elementos.modal) {
        elementos.modal.addEventListener('click', (evento) => {
            const tarjeta = elementos.modal.querySelector('.modal-deportista-tarjeta');
            if (tarjeta && !tarjeta.contains(evento.target)) {
                cerrarModalDeportista();
            }
        });
    }

    if (elementos.modalBtnAnterior) {
        elementos.modalBtnAnterior.addEventListener('click', () => navegarPerfil(-1));
    }

    if (elementos.modalBtnSiguiente) {
        elementos.modalBtnSiguiente.addEventListener('click', () => navegarPerfil(1));
    }

    document.addEventListener('keydown', (evento) => {
        if (!elementos.modal?.classList.contains('activa')) return;
        if (evento.key === 'Escape') {
            cerrarModalDeportista();
        } else if (evento.key === 'ArrowLeft') {
            navegarPerfil(-1);
        } else if (evento.key === 'ArrowRight') {
            navegarPerfil(1);
        }
    });

    // Inicialización automática
    inicializarFiltros();
    renderizarDeportistas();
});
