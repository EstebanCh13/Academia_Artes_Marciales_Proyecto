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

  const botonCrearGrupo = document.getElementById('botonCrearGrupo');
  const cuerpoTablaGrupos = document.getElementById('cuerpoTablaGrupos');
  const modalCrearGrupo = document.getElementById('modalCrearGrupo');
  const formularioCrearGrupo = document.getElementById('formularioCrearGrupo');
  const modalProgresoGrupo = document.getElementById('modalProgresoGrupo');
  const cuerpoModalProgreso = document.getElementById('cuerpoModalProgreso');
  const contenedorAvisos = document.getElementById('contenedorAvisos');

  const estadoDeportivo = {
    grupos: []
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
     Renderizado de grupos
     --------------------------------------------------------- */
  function renderizarGrupos() {
    const mensajeTablaVacia = document.getElementById('mensajeTablaVacia');
    cuerpoTablaGrupos.innerHTML = estadoDeportivo.grupos
      .map(
        (grupo) => `
        <tr data-id="${grupo.id}">
          <td class="celda-grupo">${escaparHtml(grupo.nombre)}</td>
          <td>${escaparHtml(grupo.categoria)}</td>
          <td>${escaparHtml(grupo.sede)}</td>
          <td>${escaparHtml(grupo.maestro)}</td>
          <td class="celda-cupos">${grupo.inscritos} / ${grupo.cupoMaximo}</td>
          <td class="columna-seguimiento">
            <button type="button" class="accion-tabla accion-verde" data-accion="progreso" data-id="${grupo.id}">Ver progreso</button>
          </td>
        </tr>
      `
      )
      .join('');
    if (mensajeTablaVacia) {
      mensajeTablaVacia.hidden = estadoDeportivo.grupos.length > 0;
    }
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

  [modalCrearGrupo, modalProgresoGrupo].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) cerrarModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cerrarModal(modalCrearGrupo);
      cerrarModal(modalProgresoGrupo);
      cerrarDesplegables();
    }
  });

  botonCrearGrupo.addEventListener('click', () => {
    formularioCrearGrupo.reset();
    document.getElementById('cupoMaximoGrupo').value = '20';
    abrirModal(modalCrearGrupo);
    document.getElementById('nombreGrupo').focus();
  });

  formularioCrearGrupo.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombreGrupo').value.trim();
    const categoria = document.getElementById('categoriaGrupo').value.trim();
    const sede = document.getElementById('sedeGrupo').value;
    const maestro = document.getElementById('maestroGrupo').value.trim();
    const cupoMaximo = Number(document.getElementById('cupoMaximoGrupo').value) || 20;

    if (!nombre || !categoria || !maestro) return;

    estadoDeportivo.grupos.push({
      id: Date.now(),
      nombre,
      categoria,
      sede,
      maestro,
      inscritos: 0,
      cupoMaximo,
      asistenciaPromedio: '100%',
      enfoqueActual: 'Plan técnico inicial asignado por coordinación deportiva.'
    });

    renderizarGrupos();
    cerrarModal(modalCrearGrupo);
    mostrarAviso(`Grupo "${nombre}" creado correctamente.`);
  });

  cuerpoTablaGrupos.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-accion="progreso"]');
    if (!btn) return;

    const grupo = estadoDeportivo.grupos.find((g) => g.id === Number(btn.dataset.id));
    if (!grupo) return;

    cuerpoModalProgreso.innerHTML = `
      <dl class="lista-detalles">
        <dt>Grupo</dt>
        <dd>${escaparHtml(grupo.nombre)}</dd>
        <dt>Categoría</dt>
        <dd>${escaparHtml(grupo.categoria)}</dd>
        <dt>Sede</dt>
        <dd>${escaparHtml(grupo.sede)}</dd>
        <dt>Maestro</dt>
        <dd>${escaparHtml(grupo.maestro)}</dd>
        <dt>Ocupación</dt>
        <dd class="dato-tecnico">${grupo.inscritos} / ${grupo.cupoMaximo} deportistas</dd>
        <dt>Asistencia</dt>
        <dd class="dato-tecnico">${escaparHtml(grupo.asistenciaPromedio)}</dd>
        <dt>Enfoque técnico</dt>
        <dd>${escaparHtml(grupo.enfoqueActual)}</dd>
      </dl>
    `;

    abrirModal(modalProgresoGrupo);
  });

  /* Inicializar */
  renderizarGrupos();
})();
