(() => {
  'use strict';

  const contenedorPanel = document.getElementById('contenedorPanel');
  const alternarBarraLateral = document.getElementById('alternarBarraLateral');
  const fondoMovil = document.getElementById('fondoMovil');
  const grupoUsuarios = document.getElementById('grupoUsuarios');
  const alternarUsuarios = document.getElementById('alternarUsuarios');

  const botonNotificaciones = document.getElementById('botonNotificaciones');
  const menuNotificaciones = document.getElementById('menuNotificaciones');
  const contadorNotificaciones = document.getElementById('contadorNotificaciones');
  const marcarNotificacionesLeidas = document.getElementById('marcarNotificacionesLeidas');

  const botonPerfil = document.getElementById('botonPerfil');
  const menuPerfil = document.getElementById('menuPerfil');

  const campoBusquedaAlumno = document.getElementById('campoBusquedaAlumno');
  const filtroSede = document.getElementById('filtroSede');
  const filtroEstado = document.getElementById('filtroEstado');
  const cuerpoTablaAlumnos = document.getElementById('cuerpoTablaAlumnos');
  const mensajeTablaVacia = document.getElementById('mensajeTablaVacia');
  const resumenPaginacion = document.getElementById('resumenPaginacion');
  const botonAnterior = document.getElementById('botonAnterior');
  const botonSiguiente = document.getElementById('botonSiguiente');
  const contadorPestanaAlumnos = document.getElementById('contadorPestanaAlumnos');

  const botonCrearUsuario = document.getElementById('botonCrearUsuario');
  const modalUsuario = document.getElementById('modalUsuario');
  const tituloModalUsuario = document.getElementById('tituloModalUsuario');
  const formularioUsuario = document.getElementById('formularioUsuario');
  const idUsuarioEdicion = document.getElementById('idUsuarioEdicion');

  const modalPerfil = document.getElementById('modalPerfil');
  const cuerpoModalPerfil = document.getElementById('cuerpoModalPerfil');
  const contenedorAvisos = document.getElementById('contenedorAvisos');

  const estadoDirectorio = {
    totalAlumnos: 0,
    paginaActual: 1,
    porPagina: 3,
    alumnos: []
  };

  /* ---------------------------------------------------------
     Utilidades de interfaz
     --------------------------------------------------------- */
  function mostrarAviso(mensaje) {
    const aviso = document.createElement('div');
    aviso.className = 'aviso-flotante';
    aviso.textContent = mensaje;
    contenedorAvisos.appendChild(aviso);
    setTimeout(() => {
      aviso.remove();
    }, 3200);
  }

  function normalizarTexto(valor) {
    return valor
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function escaparHtml(texto) {
    const contenedor = document.createElement('div');
    contenedor.textContent = texto;
    return contenedor.innerHTML;
  }

  /* ---------------------------------------------------------
     Barra lateral y navegación
     --------------------------------------------------------- */
  alternarBarraLateral.addEventListener('click', () => {
    if (window.innerWidth <= 860) {
      contenedorPanel.classList.toggle('panel-movil-abierto');
    } else {
      contenedorPanel.classList.toggle('panel-colapsado');
    }
  });

  fondoMovil.addEventListener('click', () => {
    contenedorPanel.classList.remove('panel-movil-abierto');
  });

  alternarUsuarios.addEventListener('click', () => {
    const estaDesplegado = grupoUsuarios.classList.toggle('desplegado');
    alternarUsuarios.setAttribute('aria-expanded', String(estaDesplegado));
  });

  document.querySelectorAll('.navegacion-lateral .enlace-menu[data-seccion], .subenlace-menu[data-seccion]').forEach((item) => {
    item.addEventListener('click', (e) => {
      const seccion = item.dataset.seccion;
      if (seccion === 'Dashboard' || seccion === 'Alumnos' || seccion === 'Matrículas' || seccion === 'Mensualidades' || seccion === 'Academias y convenios' || seccion === 'Gestión deportiva' || seccion === 'Eventos y torneos' || seccion === 'Ascensos y niveles' || seccion === 'Pagos' || seccion === 'Indumentaria' || seccion === 'Reportes' || seccion === 'Contenido web' || seccion === 'Configuración') return;
      e.preventDefault();
      mostrarAviso(`Módulo "${seccion}" disponible en navegación administrativa.`);
      if (window.innerWidth <= 860) {
        contenedorPanel.classList.remove('panel-movil-abierto');
      }
    });
  });

  document.getElementById('botonVolverInicio').addEventListener('click', (e) => {
    e.preventDefault();
    mostrarAviso('Redirigiendo al portal principal de Liga MMA Boyacá...');
  });

  function manejarCierreSesion() {
    mostrarAviso('Sesión administrativa cerrada correctamente.');
  }

  document.getElementById('botonCerrarSesion').addEventListener('click', manejarCierreSesion);
  document.getElementById('cerrarSesionMenu').addEventListener('click', manejarCierreSesion);

  /* ---------------------------------------------------------
     Desplegables barra superior
     --------------------------------------------------------- */
  function cerrarDesplegables() {
    menuNotificaciones.classList.remove('visible');
    menuPerfil.classList.remove('visible');
    botonNotificaciones.setAttribute('aria-expanded', 'false');
    botonPerfil.setAttribute('aria-expanded', 'false');
  }

  botonNotificaciones.addEventListener('click', (e) => {
    e.stopPropagation();
    const abrir = !menuNotificaciones.classList.contains('visible');
    cerrarDesplegables();
    if (abrir) {
      menuNotificaciones.classList.add('visible');
      botonNotificaciones.setAttribute('aria-expanded', 'true');
    }
  });

  botonPerfil.addEventListener('click', (e) => {
    e.stopPropagation();
    const abrir = !menuPerfil.classList.contains('visible');
    cerrarDesplegables();
    if (abrir) {
      menuPerfil.classList.add('visible');
      botonPerfil.setAttribute('aria-expanded', 'true');
    }
  });

  marcarNotificacionesLeidas.addEventListener('click', () => {
    contadorNotificaciones.style.display = 'none';
    mostrarAviso('Todas las notificaciones fueron marcadas como leídas.');
    cerrarDesplegables();
  });

  document.querySelectorAll('[data-accion-perfil]').forEach((btn) => {
    btn.addEventListener('click', () => {
      cerrarDesplegables();
      mostrarAviso(`Abriendo configuración de ${btn.textContent.toLowerCase()}.`);
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.contenedor-desplegable')) {
      cerrarDesplegables();
    }
  });

  /* ---------------------------------------------------------
     Pestañas de usuarios
     --------------------------------------------------------- */
  document.querySelectorAll('.pestana-usuario').forEach((pestana) => {
    pestana.addEventListener('click', () => {
      const tipo = pestana.dataset.pestana;
      if (tipo === 'alumnos') return;
      mostrarAviso(`Vista "${pestana.textContent.trim()}" se abrirá en su respectivo módulo.`);
    });
  });

  /* ---------------------------------------------------------
     Filtrado, paginación y renderizado de tabla
     --------------------------------------------------------- */
  function obtenerFiltrados() {
    const consulta = normalizarTexto(campoBusquedaAlumno.value.trim());
    const sedeSeleccionada = filtroSede.value;
    const estadoSeleccionado = filtroEstado.value;

    return estadoDirectorio.alumnos.filter((alumno) => {
      const coincideTexto =
        !consulta ||
        normalizarTexto(`${alumno.nombre} ${alumno.documento} ${alumno.correo}`).includes(consulta);
      const coincideSede = sedeSeleccionada === 'todas' || alumno.sede === sedeSeleccionada;
      const coincideEstado = estadoSeleccionado === 'todos' || alumno.estado === estadoSeleccionado;
      return coincideTexto && coincideSede && coincideEstado;
    });
  }

  function renderizarTabla() {
    const filtrados = obtenerFiltrados();
    const totalPaginas = Math.max(1, Math.ceil(filtrados.length / estadoDirectorio.porPagina));
    if (estadoDirectorio.paginaActual > totalPaginas) {
      estadoDirectorio.paginaActual = totalPaginas;
    }

    const inicio = (estadoDirectorio.paginaActual - 1) * estadoDirectorio.porPagina;
    const visibles = filtrados.slice(inicio, inicio + estadoDirectorio.porPagina);

    cuerpoTablaAlumnos.innerHTML = visibles
      .map((alumno) => {
        const claseEstado = alumno.estado === 'Activo' ? 'estado-activo' : 'estado-inactivo';
        return `
          <tr data-id="${alumno.id}">
            <td>
              <div class="celda-usuario">
                <span class="nombre-usuario">${escaparHtml(alumno.nombre)}</span>
                <span class="correo-usuario">${escaparHtml(alumno.correo)}</span>
              </div>
            </td>
            <td class="celda-documento">${escaparHtml(alumno.documento)}</td>
            <td>${escaparHtml(alumno.sede)}</td>
            <td>${escaparHtml(alumno.categoria)}</td>
            <td>
              <span class="etiqueta-estado ${claseEstado}">
                <span class="punto-estado"></span>${escaparHtml(alumno.estado)}
              </span>
            </td>
            <td class="columna-acciones">
              <div class="grupo-acciones-tabla">
                <button type="button" class="accion-tabla accion-oscura" data-accion="consultar" data-id="${alumno.id}">Consultar perfil</button>
                <button type="button" class="accion-tabla accion-verde" data-accion="editar" data-id="${alumno.id}">Editar</button>
              </div>
            </td>
          </tr>
        `;
      })
      .join('');

    mensajeTablaVacia.hidden = visibles.length > 0;
    contadorPestanaAlumnos.textContent = estadoDirectorio.totalAlumnos;

    const hayFiltrosActivos =
      campoBusquedaAlumno.value.trim() !== '' ||
      filtroSede.value !== 'todas' ||
      filtroEstado.value !== 'todos';

    const totalMostrado = hayFiltrosActivos ? filtrados.length : estadoDirectorio.totalAlumnos;
    resumenPaginacion.textContent = `Mostrando ${visibles.length} de ${totalMostrado} alumnos`;

    botonAnterior.disabled = estadoDirectorio.paginaActual <= 1;
    botonAnterior.classList.toggle('deshabilitado', botonAnterior.disabled);
    botonAnterior.classList.toggle('activo-pagina', !botonAnterior.disabled);

    botonSiguiente.disabled = estadoDirectorio.paginaActual >= totalPaginas;
    botonSiguiente.classList.toggle('deshabilitado', botonSiguiente.disabled);
    botonSiguiente.classList.toggle('activo-pagina', !botonSiguiente.disabled);
  }

  [campoBusquedaAlumno, filtroSede, filtroEstado].forEach((control) => {
    control.addEventListener('input', () => {
      estadoDirectorio.paginaActual = 1;
      renderizarTabla();
    });
    control.addEventListener('change', () => {
      estadoDirectorio.paginaActual = 1;
      renderizarTabla();
    });
  });

  botonAnterior.addEventListener('click', () => {
    if (estadoDirectorio.paginaActual > 1) {
      estadoDirectorio.paginaActual -= 1;
      renderizarTabla();
    }
  });

  botonSiguiente.addEventListener('click', () => {
    const totalPaginas = Math.ceil(obtenerFiltrados().length / estadoDirectorio.porPagina);
    if (estadoDirectorio.paginaActual < totalPaginas) {
      estadoDirectorio.paginaActual += 1;
      renderizarTabla();
    }
  });

  /* ---------------------------------------------------------
     Modales (Crear, Editar, Consultar perfil)
     --------------------------------------------------------- */
  function abrirModal(modal) {
    modal.hidden = false;
  }

  function cerrarModal(modal) {
    modal.hidden = true;
  }

  document.querySelectorAll('[data-cerrar-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const objetivo = document.getElementById(btn.dataset.cerrarModal);
      if (objetivo) cerrarModal(objetivo);
    });
  });

  [modalUsuario, modalPerfil].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) cerrarModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cerrarModal(modalUsuario);
      cerrarModal(modalPerfil);
      cerrarDesplegables();
    }
  });

  botonCrearUsuario.addEventListener('click', () => {
    formularioUsuario.reset();
    idUsuarioEdicion.value = '';
    tituloModalUsuario.textContent = 'CREAR NUEVO ALUMNO';
    abrirModal(modalUsuario);
    document.getElementById('nombreUsuario').focus();
  });

  formularioUsuario.addEventListener('submit', (e) => {
    e.preventDefault();
    const idEdicion = idUsuarioEdicion.value;
    const nombre = document.getElementById('nombreUsuario').value.trim();
    const correo = document.getElementById('correoUsuario').value.trim();
    const documento = document.getElementById('documentoUsuario').value.trim();
    const sede = document.getElementById('sedeUsuario').value;
    const categoria = document.getElementById('categoriaUsuario').value.trim();
    const estado = document.getElementById('estadoUsuario').value;

    if (!nombre || !correo || !documento) return;

    if (idEdicion) {
      const alumno = estadoDirectorio.alumnos.find((a) => a.id === Number(idEdicion));
      if (alumno) {
        alumno.nombre = nombre;
        alumno.correo = correo;
        alumno.documento = documento;
        alumno.sede = sede;
        alumno.categoria = categoria;
        alumno.estado = estado;
        mostrarAviso(`Datos actualizados para ${nombre}.`);
      }
    } else {
      estadoDirectorio.alumnos.unshift({
        id: Date.now(),
        nombre,
        correo,
        documento,
        sede,
        categoria,
        estado,
        nivel: 'Nivel I · Base',
        ingreso: '27 Nov 2026'
      });
      estadoDirectorio.totalAlumnos += 1;
      estadoDirectorio.paginaActual = 1;
      mostrarAviso(`Alumno ${nombre} creado correctamente.`);
    }

    cerrarModal(modalUsuario);
    renderizarTabla();
  });

  cuerpoTablaAlumnos.addEventListener('click', (e) => {
    const boton = e.target.closest('.accion-tabla');
    if (!boton) return;

    const id = Number(boton.dataset.id);
    const accion = boton.dataset.accion;
    const alumno = estadoDirectorio.alumnos.find((a) => a.id === id);
    if (!alumno) return;

    if (accion === 'consultar') {
      cuerpoModalPerfil.innerHTML = `
        <dl class="lista-detalles">
          <dt>Nombre</dt>
          <dd>${escaparHtml(alumno.nombre)}</dd>
          <dt>Correo</dt>
          <dd>${escaparHtml(alumno.correo)}</dd>
          <dt>Documento</dt>
          <dd class="dato-tecnico">${escaparHtml(alumno.documento)}</dd>
          <dt>Sede</dt>
          <dd>${escaparHtml(alumno.sede)}</dd>
          <dt>Categoría</dt>
          <dd>${escaparHtml(alumno.categoria)}</dd>
          <dt>Nivel técnico</dt>
          <dd>${escaparHtml(alumno.nivel)}</dd>
          <dt>Fecha ingreso</dt>
          <dd class="dato-tecnico">${escaparHtml(alumno.ingreso)}</dd>
          <dt>Estado</dt>
          <dd>${escaparHtml(alumno.estado)}</dd>
        </dl>
      `;
      abrirModal(modalPerfil);
    } else if (accion === 'editar') {
      idUsuarioEdicion.value = String(alumno.id);
      tituloModalUsuario.textContent = 'EDITAR DATOS DEL ALUMNO';
      document.getElementById('nombreUsuario').value = alumno.nombre;
      document.getElementById('correoUsuario').value = alumno.correo;
      document.getElementById('documentoUsuario').value = alumno.documento;
      document.getElementById('sedeUsuario').value = alumno.sede;
      document.getElementById('categoriaUsuario').value = alumno.categoria;
      document.getElementById('estadoUsuario').value = alumno.estado;
      abrirModal(modalUsuario);
    }
  });

  /* Inicializar */
  renderizarTabla();
})();
