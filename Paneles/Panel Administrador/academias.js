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

  const botonNuevoConvenio = document.getElementById('botonNuevoConvenio');
  const botonCrearAcademia = document.getElementById('botonCrearAcademia');
  const cuadriculaAcademias = document.getElementById('cuadriculaAcademias');
  const cuerpoTablaConvenios = document.getElementById('cuerpoTablaConvenios');
  const mensajeTablaVacia = document.getElementById('mensajeTablaVacia');

  const modalAcademia = document.getElementById('modalAcademia');
  const tituloModalAcademia = document.getElementById('tituloModalAcademia');
  const formularioAcademia = document.getElementById('formularioAcademia');
  const idAcademiaEdicion = document.getElementById('idAcademiaEdicion');

  const modalConvenio = document.getElementById('modalConvenio');
  const formularioConvenio = document.getElementById('formularioConvenio');
  const contenedorAvisos = document.getElementById('contenedorAvisos');

  const estadoAcademias = {
    academias: [],
    convenios: []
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
      if (seccion === 'Dashboard' || seccion === 'Alumnos' || seccion === 'Matrículas' || seccion === 'Mensualidades' || seccion === 'Academias y convenios' || seccion === 'Gestión deportiva' || seccion === 'Eventos y torneos' || seccion === 'Ascensos y niveles' || seccion === 'Pagos' || seccion === 'Indumentaria' || seccion === 'Reportes' || seccion === 'Contenido web' || seccion === 'Configuración') {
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
     Renderizado de academias y convenios
     --------------------------------------------------------- */
  function renderizarAcademias() {
    if (estadoAcademias.academias.length === 0) {
      cuadriculaAcademias.innerHTML =
        '<article class="tarjeta-academia"><p class="mensaje-tabla-vacia">No hay academias registradas aún.</p></article>';
      return;
    }

    cuadriculaAcademias.innerHTML = estadoAcademias.academias
      .map(
        (acad) => `
        <article class="tarjeta-academia" data-id="${acad.id}">
          <div class="cabecera-academia">
            <div class="bloque-nombre-academia">
              <h3 class="nombre-academia">${escaparHtml(acad.nombre)}</h3>
              <p class="direccion-academia">${escaparHtml(acad.direccion)}</p>
            </div>
            <span class="etiqueta-estado estado-activo">
              <span class="punto-estado"></span>${escaparHtml(acad.estado)}
            </span>
          </div>

          <div class="cuerpo-academia">
            <p class="detalle-maestro">Maestro principal: ${escaparHtml(acad.maestro)}</p>
            <p class="detalle-matricula">${acad.alumnos} alumnos matriculados · ${acad.grupos} grupos</p>
            <p class="detalle-horario">${escaparHtml(acad.horario)}</p>
          </div>

          <div class="pie-tarjeta-academia">
            <button type="button" class="enlace-accion-tarjeta" data-accion="editar-academia" data-id="${acad.id}">Editar academia</button>
            <button type="button" class="enlace-accion-tarjeta enlace-verde" data-accion="ver-alumnos" data-academia="${escaparHtml(acad.nombre)}">Ver alumnos &rarr;</button>
          </div>
        </article>
      `
      )
      .join('');
  }

  function renderizarConvenios() {
    cuerpoTablaConvenios.innerHTML = estadoAcademias.convenios
      .map(
        (conv) => `
        <tr data-id="${conv.id}">
          <td class="celda-institucion">${escaparHtml(conv.institucion)}</td>
          <td>${escaparHtml(conv.municipio)}</td>
          <td>${escaparHtml(conv.maestro)}</td>
          <td class="celda-beneficiarios">${escaparHtml(conv.beneficiarios)}</td>
          <td>
            <span class="etiqueta-estado estado-activo">
              <span class="punto-estado"></span>${escaparHtml(conv.estado)}
            </span>
          </td>
        </tr>
      `
      )
      .join('');

    mensajeTablaVacia.hidden = estadoAcademias.convenios.length > 0;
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

  [modalAcademia, modalConvenio].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) cerrarModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cerrarModal(modalAcademia);
      cerrarModal(modalConvenio);
      cerrarDesplegables();
    }
  });

  /* Crear / Editar Academia */
  botonCrearAcademia.addEventListener('click', () => {
    formularioAcademia.reset();
    idAcademiaEdicion.value = '';
    tituloModalAcademia.textContent = 'CREAR ACADEMIA';
    abrirModal(modalAcademia);
    document.getElementById('nombreAcademia').focus();
  });

  formularioAcademia.addEventListener('submit', (e) => {
    e.preventDefault();
    const idEdicion = idAcademiaEdicion.value;
    const nombre = document.getElementById('nombreAcademia').value.trim();
    const direccion = document.getElementById('direccionAcademia').value.trim();
    const maestro = document.getElementById('maestroAcademia').value.trim();
    const alumnos = Number(document.getElementById('alumnosAcademia').value) || 0;
    const grupos = Number(document.getElementById('gruposAcademia').value) || 1;
    const horario = document.getElementById('horarioAcademia').value.trim();

    if (!nombre || !direccion || !maestro) return;

    if (idEdicion) {
      const acad = estadoAcademias.academias.find((a) => a.id === Number(idEdicion));
      if (acad) {
        acad.nombre = nombre;
        acad.direccion = direccion;
        acad.maestro = maestro;
        acad.alumnos = alumnos;
        acad.grupos = grupos;
        acad.horario = horario;
        mostrarAviso(`Datos de ${nombre} actualizados.`);
      }
    } else {
      estadoAcademias.academias.push({
        id: Date.now(),
        nombre,
        direccion,
        maestro,
        alumnos,
        grupos,
        horario,
        estado: 'Activo'
      });
      mostrarAviso(`Academia ${nombre} registrada con éxito.`);
    }

    renderizarAcademias();
    cerrarModal(modalAcademia);
  });

  /* Acciones dentro de las tarjetas */
  cuadriculaAcademias.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-accion]');
    if (!btn) return;

    const accion = btn.dataset.accion;

    if (accion === 'editar-academia') {
      const id = Number(btn.dataset.id);
      const acad = estadoAcademias.academias.find((a) => a.id === id);
      if (!acad) return;

      idAcademiaEdicion.value = String(acad.id);
      tituloModalAcademia.textContent = 'EDITAR ACADEMIA';
      document.getElementById('nombreAcademia').value = acad.nombre;
      document.getElementById('direccionAcademia').value = acad.direccion;
      document.getElementById('maestroAcademia').value = acad.maestro;
      document.getElementById('alumnosAcademia').value = acad.alumnos;
      document.getElementById('gruposAcademia').value = acad.grupos;
      document.getElementById('horarioAcademia').value = acad.horario;
      abrirModal(modalAcademia);
    } else if (accion === 'ver-alumnos') {
      const nombreAcad = btn.dataset.academia;
      window.location.href = 'usuarios - alumno.html';
    }
  });

  /* Crear Convenio */
  botonNuevoConvenio.addEventListener('click', () => {
    formularioConvenio.reset();
    abrirModal(modalConvenio);
    document.getElementById('institucionConvenio').focus();
  });

  formularioConvenio.addEventListener('submit', (e) => {
    e.preventDefault();
    const institucion = document.getElementById('institucionConvenio').value.trim();
    const municipio = document.getElementById('municipioConvenio').value;
    const maestro = document.getElementById('maestroConvenio').value.trim();
    const beneficiarios = document.getElementById('beneficiariosConvenio').value.trim();
    const estado = document.getElementById('estadoConvenio').value;

    if (!institucion || !maestro) return;

    estadoAcademias.convenios.push({
      id: Date.now(),
      institucion,
      municipio,
      maestro,
      beneficiarios,
      estado
    });

    renderizarConvenios();
    cerrarModal(modalConvenio);
    mostrarAviso(`Convenio con ${institucion} creado exitosamente.`);
  });

  /* Inicializar */
  renderizarAcademias();
  renderizarConvenios();
})();
