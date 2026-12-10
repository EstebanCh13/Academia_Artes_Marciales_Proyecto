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

  const botonPublicarNovedad = document.getElementById('botonPublicarNovedad');
  const cuerpoTablaSecciones = document.getElementById('cuerpoTablaSecciones');
  const modalNovedad = document.getElementById('modalNovedad');
  const formularioNovedad = document.getElementById('formularioNovedad');
  const modalSeccion = document.getElementById('modalSeccion');
  const formularioSeccion = document.getElementById('formularioSeccion');
  const contenedorAvisos = document.getElementById('contenedorAvisos');

  const estadoContenidoWeb = {
    secciones: [
      {
        id: 1,
        nombre: 'Información institucional (Sobre nosotros)',
        cantidad: 0,
        unidad: 'bloques',
        actualizacion: '—',
        estado: 'Sin publicar',
        accion: 'Editar sección'
      },
      {
        id: 2,
        nombre: 'Deportistas destacados',
        cantidad: 0,
        unidad: 'perfiles activos',
        actualizacion: '—',
        estado: 'Sin publicar',
        accion: 'Gestionar'
      },
      {
        id: 3,
        nombre: 'Profesores y cuerpo técnico',
        cantidad: 0,
        unidad: 'maestros',
        actualizacion: '—',
        estado: 'Sin publicar',
        accion: 'Gestionar'
      },
      {
        id: 4,
        nombre: 'Novedades y noticias',
        cantidad: 0,
        unidad: 'publicaciones',
        actualizacion: '—',
        estado: 'Sin publicar',
        accion: 'Gestionar'
      }
    ]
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
     Renderizado de tabla de secciones
     --------------------------------------------------------- */
  function renderizarSecciones() {
    cuerpoTablaSecciones.innerHTML = estadoContenidoWeb.secciones
      .map((sec) => {
        const claseEstado = sec.estado === 'Publicado' ? 'estado-publicado' : 'estado-sin-publicar';
        return `
          <tr data-id="${sec.id}">
            <td class="celda-seccion">${escaparHtml(sec.nombre)}</td>
            <td>${sec.cantidad} ${escaparHtml(sec.unidad)}</td>
            <td class="celda-fecha">${escaparHtml(sec.actualizacion)}</td>
            <td>
              <span class="etiqueta-estado ${claseEstado}">${escaparHtml(sec.estado)}</span>
            </td>
            <td class="columna-edicion">
              <button type="button" class="accion-tabla" data-accion="editar" data-id="${sec.id}">${escaparHtml(sec.accion)}</button>
            </td>
          </tr>
        `;
      })
      .join('');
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

  [modalNovedad, modalSeccion].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) cerrarModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cerrarModal(modalNovedad);
      cerrarModal(modalSeccion);
      cerrarDesplegables();
    }
  });

  botonPublicarNovedad.addEventListener('click', () => {
    formularioNovedad.reset();
    abrirModal(modalNovedad);
    document.getElementById('tituloNovedad').focus();
  });

  formularioNovedad.addEventListener('submit', (e) => {
    e.preventDefault();
    const titulo = document.getElementById('tituloNovedad').value.trim();
    if (!titulo) return;

    const seccionNovedades = estadoContenidoWeb.secciones.find((s) => s.id === 4);
    if (seccionNovedades) {
      seccionNovedades.cantidad += 1;
      seccionNovedades.actualizacion = '10 Dic 2026';
      seccionNovedades.estado = 'Publicado';
    }

    renderizarSecciones();
    cerrarModal(modalNovedad);
    mostrarAviso(`Novedad "${titulo}" publicada en el portal web.`);
  });

  cuerpoTablaSecciones.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-accion="editar"]');
    if (!btn) return;
    const sec = estadoContenidoWeb.secciones.find((s) => s.id === Number(btn.dataset.id));
    if (!sec) return;

    document.getElementById('idSeccionEdicion').value = String(sec.id);
    document.getElementById('nombreSeccionModal').textContent = sec.nombre;
    document.getElementById('cantidadRegistrosSeccion').value = sec.cantidad;
    document.getElementById('estadoSeccion').value = sec.estado;
    abrirModal(modalSeccion);
  });

  formularioSeccion.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = Number(document.getElementById('idSeccionEdicion').value);
    const sec = estadoContenidoWeb.secciones.find((s) => s.id === id);
    if (!sec) return;

    sec.cantidad = Math.max(0, Number(document.getElementById('cantidadRegistrosSeccion').value) || 0);
    sec.estado = document.getElementById('estadoSeccion').value;
    sec.actualizacion = sec.estado === 'Publicado' ? '10 Dic 2026' : '—';

    renderizarSecciones();
    cerrarModal(modalSeccion);
    mostrarAviso(`Sección "${sec.nombre}" actualizada.`);
  });

  /* Inicializar */
  renderizarSecciones();
})();
