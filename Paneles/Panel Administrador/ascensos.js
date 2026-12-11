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

  const botonProgramarEvaluacion = document.getElementById('botonProgramarEvaluacion');
  const cuerpoTablaAscensos = document.getElementById('cuerpoTablaAscensos');
  const mensajeTablaVacia = document.getElementById('mensajeTablaVacia');

  const modalEvaluacion = document.getElementById('modalEvaluacion');
  const formularioEvaluacion = document.getElementById('formularioEvaluacion');
  const modalGestionAscenso = document.getElementById('modalGestionAscenso');
  const tituloModalGestion = document.getElementById('tituloModalGestion');
  const cuerpoModalGestion = document.getElementById('cuerpoModalGestion');
  const pieModalGestion = document.getElementById('pieModalGestion');
  const contenedorAvisos = document.getElementById('contenedorAvisos');

  const estadoAscensos = {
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
      if (
        seccion === 'Dashboard' ||
        seccion === 'Alumnos' ||
        seccion === 'Matrículas' ||
        seccion === 'Mensualidades' ||
        seccion === 'Academias y convenios' ||
        seccion === 'Gestión deportiva' ||
        seccion === 'Eventos y torneos' ||
        seccion === 'Ascensos y niveles' ||
        seccion === 'Pagos' ||
        seccion === 'Indumentaria' ||
        seccion === 'Reportes' ||
        seccion === 'Contenido web' ||
        seccion === 'Configuración'
      ) {
        return;
      }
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

  if (marcarNotificacionesLeidas) {
    marcarNotificacionesLeidas.addEventListener('click', () => {
      contadorNotificaciones.style.display = 'none';
      mostrarAviso('Todas las notificaciones fueron marcadas como leídas.');
      cerrarDesplegables();
    });
  }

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
     Renderizado de tabla de ascensos
     --------------------------------------------------------- */
  function obtenerClaseEstado(estado) {
    if (estado === 'Aprobado') return 'estado-aprobado';
    if (estado === 'No aprobado') return 'estado-rechazado';
    return 'estado-pendiente';
  }

  function renderizarTabla() {
    cuerpoTablaAscensos.innerHTML = estadoAscensos.solicitudes
      .map((item) => {
        const accionHtml =
          item.estado === 'Pendiente'
            ? `<button type="button" class="boton-registrar" data-accion="calificar" data-id="${item.id}">Registrar nota</button>`
            : `<button type="button" class="enlace-acta" data-accion="acta" data-id="${item.id}">Ver acta</button>`;

        return `
          <tr data-id="${item.id}">
            <td class="celda-deportista">${escaparHtml(item.deportista)}</td>
            <td>${escaparHtml(item.gradoActual)} &rarr; ${escaparHtml(item.gradoSolicitado)}</td>
            <td>${escaparHtml(item.maestro)}</td>
            <td class="celda-fecha">${escaparHtml(item.fecha)}</td>
            <td>
              <span class="etiqueta-estado ${obtenerClaseEstado(item.estado)}">
                <span class="punto-estado"></span>${escaparHtml(item.estado)}
              </span>
            </td>
            <td class="columna-accion">${accionHtml}</td>
          </tr>
        `;
      })
      .join('');

    mensajeTablaVacia.hidden = estadoAscensos.solicitudes.length > 0;
  }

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

  [modalEvaluacion, modalGestionAscenso].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) cerrarModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cerrarModal(modalEvaluacion);
      cerrarModal(modalGestionAscenso);
      cerrarDesplegables();
    }
  });

  botonProgramarEvaluacion.addEventListener('click', () => {
    formularioEvaluacion.reset();
    abrirModal(modalEvaluacion);
    document.getElementById('nombreDeportista').focus();
  });

  formularioEvaluacion.addEventListener('submit', (e) => {
    e.preventDefault();
    const deportista = document.getElementById('nombreDeportista').value.trim();
    const gradoActual = document.getElementById('gradoActual').value.trim();
    const gradoSolicitado = document.getElementById('gradoSolicitado').value.trim();
    const maestro = document.getElementById('maestroEvaluador').value.trim();
    const fecha = document.getElementById('fechaEvaluacion').value.trim();

    if (!deportista || !gradoActual || !gradoSolicitado) return;

    estadoAscensos.solicitudes.unshift({
      id: Date.now(),
      deportista,
      gradoActual,
      gradoSolicitado,
      maestro,
      fecha,
      estado: 'Pendiente',
      nota: null
    });

    renderizarTabla();
    cerrarModal(modalEvaluacion);
    mostrarAviso(`Evaluación programada para ${deportista}.`);
  });

  cuerpoTablaAscensos.addEventListener('click', (e) => {
    const boton = e.target.closest('[data-accion]');
    if (!boton) return;

    const solicitud = estadoAscensos.solicitudes.find((s) => s.id === Number(boton.dataset.id));
    if (!solicitud) return;

    if (boton.dataset.accion === 'calificar') {
      tituloModalGestion.textContent = 'REGISTRAR NOTA TÉCNICA';
      cuerpoModalGestion.innerHTML = `
        <dl class="lista-detalles">
          <dt>Deportista</dt>
          <dd>${escaparHtml(solicitud.deportista)}</dd>
          <dt>Ascenso</dt>
          <dd>${escaparHtml(solicitud.gradoActual)} &rarr; ${escaparHtml(solicitud.gradoSolicitado)}</dd>
          <dt>Maestro evaluador</dt>
          <dd>${escaparHtml(solicitud.maestro)}</dd>
        </dl>
        <div class="grupo-formulario">
          <label for="notaTecnica">Calificación obtenida (0 - 100)</label>
          <input type="number" id="notaTecnica" min="0" max="100" value="90" required />
        </div>
      `;
      pieModalGestion.innerHTML = `
        <button type="button" class="boton boton-peligro" id="botonRechazarAscenso">No aprobado</button>
        <button type="button" class="boton boton-borde" id="botonCancelarAscenso">Cancelar</button>
        <button type="button" class="boton boton-primario" id="botonAprobarAscenso">Aprobar ascenso</button>
      `;

      document.getElementById('botonCancelarAscenso').addEventListener('click', () => cerrarModal(modalGestionAscenso));
      document.getElementById('botonAprobarAscenso').addEventListener('click', () => {
        const nota = Number(document.getElementById('notaTecnica').value) || 0;
        solicitud.nota = nota;
        solicitud.estado = 'Aprobado';
        renderizarTabla();
        cerrarModal(modalGestionAscenso);
        mostrarAviso(`Ascenso de ${solicitud.deportista} aprobado (${nota}/100).`);
      });
      document.getElementById('botonRechazarAscenso').addEventListener('click', () => {
        const nota = Number(document.getElementById('notaTecnica').value) || 0;
        solicitud.nota = nota;
        solicitud.estado = 'No aprobado';
        renderizarTabla();
        cerrarModal(modalGestionAscenso);
        mostrarAviso(`Evaluación de ${solicitud.deportista} registrada como no aprobada.`);
      });

      abrirModal(modalGestionAscenso);
    } else if (boton.dataset.accion === 'acta') {
      tituloModalGestion.textContent = 'ACTA DE EVALUACIÓN';
      cuerpoModalGestion.innerHTML = `
        <dl class="lista-detalles">
          <dt>Deportista</dt>
          <dd>${escaparHtml(solicitud.deportista)}</dd>
          <dt>Ascenso</dt>
          <dd>${escaparHtml(solicitud.gradoActual)} &rarr; ${escaparHtml(solicitud.gradoSolicitado)}</dd>
          <dt>Evaluador</dt>
          <dd>${escaparHtml(solicitud.maestro)}</dd>
          <dt>Fecha</dt>
          <dd class="dato-tecnico">${escaparHtml(solicitud.fecha)}</dd>
          <dt>Calificación</dt>
          <dd class="dato-tecnico">${solicitud.nota !== null ? `${solicitud.nota} / 100` : 'Registrada'}</dd>
          <dt>Estado</dt>
          <dd>${escaparHtml(solicitud.estado)}</dd>
        </dl>
      `;
      pieModalGestion.innerHTML =
        '<button type="button" class="boton boton-borde" id="botonCerrarActa">Cerrar</button>';
      document.getElementById('botonCerrarActa').addEventListener('click', () => cerrarModal(modalGestionAscenso));
      abrirModal(modalGestionAscenso);
    }
  });

  /* Inicializar */
  renderizarTabla();
})();
