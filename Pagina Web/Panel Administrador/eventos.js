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

  const botonCrearEvento = document.getElementById('botonCrearEvento');
  const cuadriculaEventos = document.getElementById('cuadriculaEventos');
  const cuerpoTablaClasificacion = document.getElementById('cuerpoTablaClasificacion');
  const mensajeTablaVacia = document.getElementById('mensajeTablaVacia');

  const modalEvento = document.getElementById('modalEvento');
  const formularioEvento = document.getElementById('formularioEvento');
  const modalDetalleEvento = document.getElementById('modalDetalleEvento');
  const cuerpoModalDetalle = document.getElementById('cuerpoModalDetalle');
  const contenedorAvisos = document.getElementById('contenedorAvisos');

  const estadoEventos = {
    eventos: [],
    clasificacion: []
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
     Renderizado de eventos y clasificación
     --------------------------------------------------------- */
  function obtenerClasePildora(tipo) {
    if (tipo === 'Torneo') return 'pildora-amarilla';
    if (tipo === 'Últimos cupos') return 'pildora-roja';
    return 'pildora-verde';
  }

  function renderizarEventos() {
    if (estadoEventos.eventos.length === 0) {
      cuadriculaEventos.innerHTML =
        '<article class="tarjeta-evento"><p class="mensaje-tabla-vacia">No hay eventos ni torneos programados aún.</p></article>';
      return;
    }

    cuadriculaEventos.innerHTML = estadoEventos.eventos
      .map(
        (ev) => `
        <article class="tarjeta-evento" data-id="${ev.id}">
          <div>
            <div class="cabecera-evento">
              <div>
                <h3 class="titulo-evento">${escaparHtml(ev.titulo)}</h3>
                <p class="meta-evento">${escaparHtml(ev.lugar)}</p>
              </div>
              <span class="pildora-estado ${obtenerClasePildora(ev.tipo)}">${escaparHtml(ev.tipo)}</span>
            </div>
            <p class="descripcion-evento" style="margin-top:10px;">${escaparHtml(ev.descripcion)}</p>
          </div>
          <div class="pie-evento">
            <span class="conteo-participantes">${escaparHtml(ev.participantes)}</span>
            <button type="button" class="enlace-evento" data-accion="detalle" data-id="${ev.id}">${escaparHtml(ev.accion)} &rarr;</button>
          </div>
        </article>
      `
      )
      .join('');
  }

  function renderizarClasificacion() {
    cuerpoTablaClasificacion.innerHTML = estadoEventos.clasificacion
      .map(
        (fila, indice) => `
        <tr>
          <td class="celda-posicion">#${indice + 1}</td>
          <td class="celda-deportista">${escaparHtml(fila.deportista)}</td>
          <td>${escaparHtml(fila.categoria)}</td>
          <td>${escaparHtml(fila.sede)}</td>
          <td class="celda-record">${escaparHtml(fila.record)}</td>
          <td class="celda-puntos">${fila.puntos} pts</td>
        </tr>
      `
      )
      .join('');

    mensajeTablaVacia.hidden = estadoEventos.clasificacion.length > 0;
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

  [modalEvento, modalDetalleEvento].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) cerrarModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cerrarModal(modalEvento);
      cerrarModal(modalDetalleEvento);
      cerrarDesplegables();
    }
  });

  botonCrearEvento.addEventListener('click', () => {
    formularioEvento.reset();
    abrirModal(modalEvento);
    document.getElementById('tituloNuevoEvento').focus();
  });

  formularioEvento.addEventListener('submit', (e) => {
    e.preventDefault();
    const titulo = document.getElementById('tituloNuevoEvento').value.trim();
    const lugar = document.getElementById('lugarEvento').value.trim();
    const tipo = document.getElementById('tipoEvento').value;
    const descripcion = document.getElementById('descripcionEvento').value.trim();

    if (!titulo || !lugar) return;

    estadoEventos.eventos.push({
      id: Date.now(),
      titulo: titulo.toUpperCase(),
      lugar,
      tipo,
      descripcion,
      participantes: '0 participantes inscritos',
      accion: tipo === 'Torneo' ? 'Gestionar llaves' : 'Ver inscritos'
    });

    renderizarEventos();
    cerrarModal(modalEvento);
    mostrarAviso(`Evento "${titulo}" creado correctamente.`);
  });

  cuadriculaEventos.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-accion="detalle"]');
    if (!btn) return;
    const evento = estadoEventos.eventos.find((ev) => ev.id === Number(btn.dataset.id));
    if (!evento) return;

    cuerpoModalDetalle.innerHTML = `
      <dl class="lista-detalles">
        <dt>Evento</dt>
        <dd>${escaparHtml(evento.titulo)}</dd>
        <dt>Lugar y fecha</dt>
        <dd>${escaparHtml(evento.lugar)}</dd>
        <dt>Tipo</dt>
        <dd>${escaparHtml(evento.tipo)}</dd>
        <dt>Inscritos</dt>
        <dd>${escaparHtml(evento.participantes)}</dd>
        <dt>Descripción</dt>
        <dd>${escaparHtml(evento.descripcion)}</dd>
      </dl>
    `;

    abrirModal(modalDetalleEvento);
  });

  /* Inicializar */
  renderizarEventos();
  renderizarClasificacion();
})();
