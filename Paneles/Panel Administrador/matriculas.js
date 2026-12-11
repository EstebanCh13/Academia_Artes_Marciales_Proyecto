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

  const campoBusquedaMatricula = document.getElementById('campoBusquedaMatricula');
  const cuerpoTablaMatriculas = document.getElementById('cuerpoTablaMatriculas');
  const mensajeTablaVacia = document.getElementById('mensajeTablaVacia');

  const botonRenovarMatricula = document.getElementById('botonRenovarMatricula');
  const botonNuevaMatricula = document.getElementById('botonNuevaMatricula');

  const modalFormularioMatricula = document.getElementById('modalFormularioMatricula');
  const tituloModalFormulario = document.getElementById('tituloModalFormulario');
  const formularioRegistroMatricula = document.getElementById('formularioRegistroMatricula');
  const modalGestionMatricula = document.getElementById('modalGestionMatricula');
  const tituloModalGestion = document.getElementById('tituloModalGestion');
  const cuerpoModalGestion = document.getElementById('cuerpoModalGestion');
  const pieModalGestion = document.getElementById('pieModalGestion');
  const contenedorAvisos = document.getElementById('contenedorAvisos');

  const estadoMatriculas = {
    filtroEstado: 'todas',
    contadores: {
      todas: 0,
      Pendiente: 0,
      Aprobado: 0,
      Rechazado: 0
    },
    solicitudes: []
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
     Contadores, filtros y tabla
     --------------------------------------------------------- */
  function actualizarContadores() {
    document.getElementById('conteoTodas').textContent = estadoMatriculas.contadores.todas;
    document.getElementById('conteoPendientes').textContent = estadoMatriculas.contadores.Pendiente;
    document.getElementById('conteoAprobadas').textContent = estadoMatriculas.contadores.Aprobado;
    document.getElementById('conteoRechazadas').textContent = estadoMatriculas.contadores.Rechazado;
    document.getElementById('insigniaPendientesLateral').textContent = estadoMatriculas.contadores.Pendiente;
  }

  function obtenerClaseEstado(estado) {
    if (estado === 'Pendiente') return 'estado-pendiente';
    if (estado === 'Aprobado') return 'estado-aprobado';
    return 'estado-rechazado';
  }

  function obtenerBotonGestion(solicitud) {
    if (solicitud.estado === 'Pendiente') {
      return `<button type="button" class="boton-gestion boton-revisar" data-accion="revisar" data-id="${solicitud.id}">Revisar y asignar</button>`;
    }
    if (solicitud.estado === 'Aprobado') {
      return `<button type="button" class="enlace-gestion" data-accion="ficha" data-id="${solicitud.id}">Ver ficha</button>`;
    }
    return `<button type="button" class="enlace-gestion" data-accion="reabrir" data-id="${solicitud.id}">Reabrir revisión</button>`;
  }

  function renderizarTabla() {
    const consulta = normalizarTexto(campoBusquedaMatricula.value.trim());
    const filtradas = estadoMatriculas.solicitudes.filter((item) => {
      const coincideEstado =
        estadoMatriculas.filtroEstado === 'todas' || item.estado === estadoMatriculas.filtroEstado;
      const coincideTexto =
        !consulta ||
        normalizarTexto(`${item.codigo} ${item.aspirante} ${item.sede} ${item.maestro}`).includes(consulta);
      return coincideEstado && coincideTexto;
    });

    cuerpoTablaMatriculas.innerHTML = filtradas
      .map(
        (item) => `
        <tr data-id="${item.id}">
          <td class="celda-codigo">${escaparHtml(item.codigo)}</td>
          <td>
            <div class="celda-aspirante">
              <span class="nombre-aspirante">${escaparHtml(item.aspirante)}</span>
              <span class="detalle-documentos ${item.alertaDocumentos ? 'detalle-alerta' : ''}">${escaparHtml(item.detalleDocumentos)}</span>
            </div>
          </td>
          <td>${escaparHtml(item.tramite)}</td>
          <td>${escaparHtml(item.sede)} · ${escaparHtml(item.maestro)}</td>
          <td>
            <span class="etiqueta-estado ${obtenerClaseEstado(item.estado)}">
              <span class="punto-estado"></span>${escaparHtml(item.estado)}
            </span>
          </td>
          <td class="columna-gestion">
            ${obtenerBotonGestion(item)}
          </td>
        </tr>
      `
      )
      .join('');

    mensajeTablaVacia.hidden = filtradas.length > 0;
  }

  document.querySelectorAll('.pildora-filtro').forEach((pildora) => {
    pildora.addEventListener('click', () => {
      document.querySelectorAll('.pildora-filtro').forEach((p) => p.classList.remove('activa'));
      pildora.classList.add('activa');
      estadoMatriculas.filtroEstado = pildora.dataset.estado;
      renderizarTabla();
    });
  });

  campoBusquedaMatricula.addEventListener('input', renderizarTabla);

  /* ---------------------------------------------------------
     Modales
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

  [modalFormularioMatricula, modalGestionMatricula].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) cerrarModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cerrarModal(modalFormularioMatricula);
      cerrarModal(modalGestionMatricula);
      cerrarDesplegables();
    }
  });

  function abrirFormulario(tipoPorDefecto) {
    formularioRegistroMatricula.reset();
    document.getElementById('tipoTramite').value = tipoPorDefecto;
    tituloModalFormulario.textContent =
      tipoPorDefecto === 'Renovación anual' ? 'RENOVAR MATRÍCULA' : 'NUEVA MATRÍCULA';
    abrirModal(modalFormularioMatricula);
    document.getElementById('nombreAspirante').focus();
  }

  botonNuevaMatricula.addEventListener('click', () => abrirFormulario('Inscripción nueva'));
  botonRenovarMatricula.addEventListener('click', () => abrirFormulario('Renovación anual'));

  formularioRegistroMatricula.addEventListener('submit', (e) => {
    e.preventDefault();
    const aspirante = document.getElementById('nombreAspirante').value.trim();
    const tramite = document.getElementById('tipoTramite').value;
    const sede = document.getElementById('sedeSolicitud').value;
    const maestro = document.getElementById('maestroSolicitud').value;
    const detalleDocumentos = document.getElementById('estadoDocumentos').value.trim();

    if (!aspirante) return;

    const prefijo = tramite === 'Renovación anual' ? 'MAT' : 'SOL';
    const consecutivo = String(900 + estadoMatriculas.solicitudes.length).padStart(4, '0');

    estadoMatriculas.solicitudes.unshift({
      id: Date.now(),
      codigo: `${prefijo}-2026-${consecutivo}`,
      aspirante,
      detalleDocumentos,
      alertaDocumentos: false,
      tramite,
      sede,
      maestro,
      estado: 'Pendiente',
      fecha: '27 Nov 2026'
    });

    estadoMatriculas.contadores.todas += 1;
    estadoMatriculas.contadores.Pendiente += 1;

    actualizarContadores();
    renderizarTabla();
    cerrarModal(modalFormularioMatricula);
    mostrarAviso(`Solicitud registrada para ${aspirante}.`);
  });

  /* Acciones sobre filas */
  cuerpoTablaMatriculas.addEventListener('click', (e) => {
    const boton = e.target.closest('[data-accion]');
    if (!boton) return;

    const id = Number(boton.dataset.id);
    const accion = boton.dataset.accion;
    const solicitud = estadoMatriculas.solicitudes.find((s) => s.id === id);
    if (!solicitud) return;

    if (accion === 'revisar') {
      tituloModalGestion.textContent = 'REVISAR Y ASIGNAR MATRÍCULA';
      cuerpoModalGestion.innerHTML = `
        <dl class="lista-detalles">
          <dt>Código</dt>
          <dd class="dato-tecnico">${escaparHtml(solicitud.codigo)}</dd>
          <dt>Aspirante</dt>
          <dd>${escaparHtml(solicitud.aspirante)}</dd>
          <dt>Trámite</dt>
          <dd>${escaparHtml(solicitud.tramite)}</dd>
          <dt>Documentación</dt>
          <dd>${escaparHtml(solicitud.detalleDocumentos)}</dd>
        </dl>
        <div class="fila-formulario">
          <div class="grupo-formulario">
            <label for="asignarSede">Sede asignada</label>
            <select id="asignarSede">
              <option value="Tunja" ${solicitud.sede === 'Tunja' ? 'selected' : ''}>Tunja</option>
              <option value="Duitama" ${solicitud.sede === 'Duitama' ? 'selected' : ''}>Duitama</option>
              <option value="Sogamoso" ${solicitud.sede === 'Sogamoso' ? 'selected' : ''}>Sogamoso</option>
            </select>
          </div>
          <div class="grupo-formulario">
            <label for="asignarMaestro">Maestro responsable</label>
            <select id="asignarMaestro">
              <option value="Carlos Mendoza">Carlos Mendoza</option>
              <option value="Andrés Patiño">Andrés Patiño</option>
              <option value="Diego Quintero">Diego Quintero</option>
            </select>
          </div>
        </div>
      `;

      pieModalGestion.innerHTML = `
        <button type="button" class="boton boton-peligro" id="botonRechazarSolicitud">Rechazar</button>
        <button type="button" class="boton boton-borde" id="botonCerrarGestion">Cancelar</button>
        <button type="button" class="boton boton-primario" id="botonAprobarAsignar">Aprobar y asignar</button>
      `;

      document.getElementById('botonCerrarGestion').addEventListener('click', () => cerrarModal(modalGestionMatricula));
      document.getElementById('botonAprobarAsignar').addEventListener('click', () => {
        solicitud.sede = document.getElementById('asignarSede').value;
        solicitud.maestro = document.getElementById('asignarMaestro').value;
        solicitud.detalleDocumentos = 'Documentación completa';
        solicitud.alertaDocumentos = false;
        solicitud.estado = 'Aprobado';
        estadoMatriculas.contadores.Pendiente = Math.max(0, estadoMatriculas.contadores.Pendiente - 1);
        estadoMatriculas.contadores.Aprobado += 1;
        actualizarContadores();
        renderizarTabla();
        cerrarModal(modalGestionMatricula);
        mostrarAviso(`Matrícula ${solicitud.codigo} aprobada y asignada a ${solicitud.maestro}.`);
      });

      document.getElementById('botonRechazarSolicitud').addEventListener('click', () => {
        solicitud.estado = 'Rechazado';
        solicitud.alertaDocumentos = true;
        solicitud.detalleDocumentos = 'Requiere corrección documental';
        estadoMatriculas.contadores.Pendiente = Math.max(0, estadoMatriculas.contadores.Pendiente - 1);
        estadoMatriculas.contadores.Rechazado += 1;
        actualizarContadores();
        renderizarTabla();
        cerrarModal(modalGestionMatricula);
        mostrarAviso(`Solicitud ${solicitud.codigo} marcada como rechazada.`);
      });

      abrirModal(modalGestionMatricula);
    } else if (accion === 'ficha') {
      tituloModalGestion.textContent = 'FICHA DE MATRÍCULA';
      cuerpoModalGestion.innerHTML = `
        <dl class="lista-detalles">
          <dt>Código</dt>
          <dd class="dato-tecnico">${escaparHtml(solicitud.codigo)}</dd>
          <dt>Alumno</dt>
          <dd>${escaparHtml(solicitud.aspirante)}</dd>
          <dt>Trámite</dt>
          <dd>${escaparHtml(solicitud.tramite)}</dd>
          <dt>Sede y maestro</dt>
          <dd>${escaparHtml(solicitud.sede)} · ${escaparHtml(solicitud.maestro)}</dd>
          <dt>Documentación</dt>
          <dd>${escaparHtml(solicitud.detalleDocumentos)}</dd>
          <dt>Estado</dt>
          <dd>${escaparHtml(solicitud.estado)}</dd>
        </dl>
      `;
      pieModalGestion.innerHTML =
        '<button type="button" class="boton boton-borde" id="botonCerrarFicha">Cerrar</button>';
      document.getElementById('botonCerrarFicha').addEventListener('click', () => cerrarModal(modalGestionMatricula));
      abrirModal(modalGestionMatricula);
    } else if (accion === 'reabrir') {
      solicitud.estado = 'Pendiente';
      solicitud.alertaDocumentos = false;
      solicitud.detalleDocumentos = 'En nueva revisión documental';
      estadoMatriculas.contadores.Rechazado = Math.max(0, estadoMatriculas.contadores.Rechazado - 1);
      estadoMatriculas.contadores.Pendiente += 1;
      actualizarContadores();
      renderizarTabla();
      mostrarAviso(`Solicitud ${solicitud.codigo} reabierta para revisión.`);
    }
  });

  /* Inicializar */
  actualizarContadores();
  renderizarTabla();
})();
