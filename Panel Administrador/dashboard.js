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

  const campoBusquedaActividad = document.getElementById('campoBusquedaActividad');
  const cuerpoTablaActividad = document.getElementById('cuerpoTablaActividad');
  const mensajeTablaVacia = document.getElementById('mensajeTablaVacia');

  const botonExportarReporte = document.getElementById('botonExportarReporte');
  const botonAbrirMatricula = document.getElementById('botonAbrirMatricula');
  const botonTodosEventos = document.getElementById('botonTodosEventos');

  const modalMatricula = document.getElementById('modalMatricula');
  const formularioMatricula = document.getElementById('formularioMatricula');
  const modalDetalle = document.getElementById('modalDetalle');
  const tituloModalDetalle = document.getElementById('tituloModalDetalle');
  const cuerpoModalDetalle = document.getElementById('cuerpoModalDetalle');
  const pieModalDetalle = document.getElementById('pieModalDetalle');
  const contenedorAvisos = document.getElementById('contenedorAvisos');

  const estadoTablero = {
    totalAlumnos: 0,
    matriculasActivas: 0,
    solicitudesPendientes: 0,
    matriculasPendientes: 0,
    ascensosPendientes: 0,
    sedes: {
      'Sede Tunja': 0,
      'Sede Duitama': 0,
      'Sede Sogamoso': 0
    },
    registros: [],
    eventos: []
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
      if (seccion === 'Alumnos' || seccion === 'Matrículas' || seccion === 'Mensualidades' || seccion === 'Academias y convenios' || seccion === 'Gestión deportiva' || seccion === 'Eventos y torneos' || seccion === 'Ascensos y niveles' || seccion === 'Pagos' || seccion === 'Indumentaria' || seccion === 'Reportes' || seccion === 'Contenido web' || seccion === 'Configuración') return;
      e.preventDefault();
      document.querySelectorAll('.navegacion-lateral .enlace-menu.activo, .subenlace-menu.activo').forEach((el) => {
        el.classList.remove('activo');
      });
      item.classList.add('activo');
      if (seccion !== 'Dashboard') {
        mostrarAviso(`Módulo "${seccion}" disponible en navegación administrativa.`);
      }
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
     Renderizado de indicadores y tabla
     --------------------------------------------------------- */
  function actualizarContadores() {
    document.getElementById('indicadorTotalAlumnos').textContent = estadoTablero.totalAlumnos;
    document.getElementById('indicadorMatriculasActivas').textContent = estadoTablero.matriculasActivas;
    const retencion = estadoTablero.totalAlumnos > 0
      ? ((estadoTablero.matriculasActivas / estadoTablero.totalAlumnos) * 100).toFixed(1)
      : '0.0';
    document.getElementById('indicadorMatriculasDetalle').textContent = `${retencion}% de retención vigente`;

    document.getElementById('indicadorSolicitudesPendientes').textContent = estadoTablero.solicitudesPendientes;
    document.getElementById('indicadorSolicitudesDetalle').textContent =
      `${estadoTablero.matriculasPendientes} matrículas · ${estadoTablero.ascensosPendientes} ascensos`;
    document.getElementById('insigniaPendientesLateral').textContent = estadoTablero.solicitudesPendientes;

    document.getElementById('conteoSedeTunja').textContent = estadoTablero.sedes['Sede Tunja'];
    document.getElementById('conteoSedeDuitama').textContent = estadoTablero.sedes['Sede Duitama'];
    document.getElementById('conteoSedeSogamoso').textContent = estadoTablero.sedes['Sede Sogamoso'];
  }

  function obtenerClaseEstado(estado) {
    switch (estado) {
      case 'Pendiente':
        return 'estado-pendiente';
      case 'Pagado':
        return 'estado-pagado';
      case 'Vencido':
        return 'estado-vencido';
      default:
        return 'estado-aprobado';
    }
  }

  function obtenerClaseAccion(tipoAccion) {
    if (tipoAccion === 'revisar') return 'accion-verde';
    if (tipoAccion === 'recordar') return 'accion-roja';
    return 'accion-oscura';
  }

  function renderizarTabla() {
    const consulta = normalizarTexto(campoBusquedaActividad.value.trim());
    const filtrados = estadoTablero.registros.filter((fila) => {
      if (!consulta) return true;
      const textoFila = normalizarTexto(`${fila.deportista} ${fila.sede} ${fila.tipo} ${fila.estado}`);
      return textoFila.includes(consulta);
    });

    cuerpoTablaActividad.innerHTML = filtrados
      .map(
        (fila) => `
        <tr data-id="${fila.id}">
          <td class="celda-deportista">${escaparHtml(fila.deportista)}</td>
          <td>${escaparHtml(fila.tipo)}</td>
          <td>${escaparHtml(fila.sede)}</td>
          <td class="celda-fecha">${escaparHtml(fila.fecha)}</td>
          <td>
            <span class="etiqueta-estado ${obtenerClaseEstado(fila.estado)}">
              <span class="punto-estado"></span>${escaparHtml(fila.estado)}
            </span>
          </td>
          <td class="columna-accion">
            <button
              type="button"
              class="accion-tabla ${obtenerClaseAccion(fila.tipoAccion)}"
              data-accion="${fila.tipoAccion}"
              data-id="${fila.id}"
            >${escaparHtml(fila.etiquetaAccion)}</button>
          </td>
        </tr>
      `
      )
      .join('');

    mensajeTablaVacia.hidden = filtrados.length > 0;
  }

  campoBusquedaActividad.addEventListener('input', renderizarTabla);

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

  [modalMatricula, modalDetalle].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) cerrarModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cerrarModal(modalMatricula);
      cerrarModal(modalDetalle);
      cerrarDesplegables();
    }
  });

  /* Nueva matrícula */
  botonAbrirMatricula.addEventListener('click', () => {
    formularioMatricula.reset();
    abrirModal(modalMatricula);
    document.getElementById('nombreDeportista').focus();
  });

  formularioMatricula.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombreDeportista').value.trim();
    const sede = document.getElementById('sedeDeportista').value;
    const tipo = document.getElementById('categoriaDeportista').value;
    const estado = document.getElementById('estadoDeportista').value;

    if (!nombre) return;

    const nuevoRegistro = {
      id: Date.now(),
      deportista: nombre,
      tipo,
      sede,
      fecha: '26 Nov 2026',
      estado,
      tipoAccion: estado === 'Pendiente' ? 'revisar' : 'acta',
      etiquetaAccion: estado === 'Pendiente' ? 'Revisar' : 'Ver acta',
      notas: `Registro administrativo generado el 26 Nov 2026 para ${sede}.`
    };

    estadoTablero.registros.unshift(nuevoRegistro);
    estadoTablero.totalAlumnos += 1;
    estadoTablero.sedes[sede] = (estadoTablero.sedes[sede] || 0) + 1;

    if (estado === 'Pendiente') {
      estadoTablero.solicitudesPendientes += 1;
      estadoTablero.matriculasPendientes += 1;
    } else {
      estadoTablero.matriculasActivas += 1;
    }

    actualizarContadores();
    renderizarTabla();
    cerrarModal(modalMatricula);
    mostrarAviso(`Matrícula registrada para ${nombre} en ${sede}.`);
  });

  /* Acciones de tabla */
  cuerpoTablaActividad.addEventListener('click', (e) => {
    const btn = e.target.closest('.accion-tabla');
    if (!btn) return;
    const id = Number(btn.dataset.id);
    const registro = estadoTablero.registros.find((r) => r.id === id);
    if (!registro) return;

    tituloModalDetalle.textContent =
      registro.tipoAccion === 'revisar'
        ? 'REVISIÓN DE SOLICITUD'
        : registro.tipoAccion === 'comprobante'
          ? 'COMPROBANTE DE PAGO'
          : registro.tipoAccion === 'recordar'
            ? 'RECORDATORIO DE MENSUALIDAD'
            : 'ACTA DE APROBACIÓN';

    cuerpoModalDetalle.innerHTML = `
      <dl class="lista-detalles">
        <dt>Deportista</dt>
        <dd>${escaparHtml(registro.deportista)}</dd>
        <dt>Trámite</dt>
        <dd>${escaparHtml(registro.tipo)}</dd>
        <dt>Sede</dt>
        <dd>${escaparHtml(registro.sede)}</dd>
        <dt>Fecha</dt>
        <dd class="dato-tecnico">${escaparHtml(registro.fecha)}</dd>
        <dt>Estado</dt>
        <dd>${escaparHtml(registro.estado)}</dd>
        <dt>Observación</dt>
        <dd>${escaparHtml(registro.notas)}</dd>
      </dl>
    `;

    pieModalDetalle.innerHTML =
      '<button type="button" class="boton boton-borde" id="botonCerrarDetalle">Cerrar</button>';

    if (registro.tipoAccion === 'revisar') {
      const botonAprobar = document.createElement('button');
      botonAprobar.type = 'button';
      botonAprobar.className = 'boton boton-primario';
      botonAprobar.textContent = 'Aprobar solicitud';
      botonAprobar.addEventListener('click', () => {
        registro.estado = 'Aprobado';
        registro.tipoAccion = 'acta';
        registro.etiquetaAccion = 'Ver acta';
        if (estadoTablero.solicitudesPendientes > 0) estadoTablero.solicitudesPendientes -= 1;
        if (estadoTablero.matriculasPendientes > 0) estadoTablero.matriculasPendientes -= 1;
        estadoTablero.matriculasActivas += 1;
        actualizarContadores();
        renderizarTabla();
        cerrarModal(modalDetalle);
        mostrarAviso(`Solicitud de ${registro.deportista} aprobada.`);
      });
      pieModalDetalle.appendChild(botonAprobar);
    } else if (registro.tipoAccion === 'recordar') {
      const botonRecordar = document.createElement('button');
      botonRecordar.type = 'button';
      botonRecordar.className = 'boton boton-primario';
      botonRecordar.textContent = 'Enviar recordatorio';
      botonRecordar.addEventListener('click', () => {
        cerrarModal(modalDetalle);
        mostrarAviso(`Recordatorio de pago enviado a ${registro.deportista}.`);
      });
      pieModalDetalle.appendChild(botonRecordar);
    }

    document.getElementById('botonCerrarDetalle').addEventListener('click', () => cerrarModal(modalDetalle));
    abrirModal(modalDetalle);
  });

  /* Eventos */
  function abrirDetalleEvento(evento) {
    tituloModalDetalle.textContent = 'DETALLE DE EVENTO';
    cuerpoModalDetalle.innerHTML = `
      <dl class="lista-detalles">
        <dt>Evento</dt>
        <dd>${escaparHtml(evento.titulo)}</dd>
        <dt>Fecha</dt>
        <dd class="dato-tecnico">${escaparHtml(evento.dia)} ${escaparHtml(evento.mes)} 2026</dd>
        <dt>Categoría</dt>
        <dd>${escaparHtml(evento.etiqueta)}</dd>
        <dt>Lugar</dt>
        <dd>${escaparHtml(evento.lugar)}</dd>
        <dt>Información</dt>
        <dd>${escaparHtml(evento.detalle)}</dd>
      </dl>
    `;
    pieModalDetalle.innerHTML =
      '<button type="button" class="boton boton-primario" id="botonCerrarEvento">Entendido</button>';
    document.getElementById('botonCerrarEvento').addEventListener('click', () => cerrarModal(modalDetalle));
    abrirModal(modalDetalle);
  }

  document.querySelectorAll('.elemento-evento').forEach((el) => {
    el.addEventListener('click', () => {
      const evento = estadoTablero.eventos.find((item) => item.id === el.dataset.evento);
      if (evento) abrirDetalleEvento(evento);
    });
  });

  botonTodosEventos.addEventListener('click', () => {
    tituloModalDetalle.textContent = 'CALENDARIO DE PRÓXIMOS EVENTOS';
    cuerpoModalDetalle.innerHTML = estadoTablero.eventos
      .map(
        (ev) => `
        <div style="padding:10px 12px;border:1px solid var(--color-borde);border-radius:10px;background:var(--color-fondo);">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <strong>${escaparHtml(ev.titulo)}</strong>
            <span style="font-family:var(--fuente-tecnica);font-size:12px;color:var(--color-bosque);font-weight:700;">${ev.dia} ${ev.mes}</span>
          </div>
          <p style="font-size:12px;color:var(--color-neutro);margin-top:4px;">${escaparHtml(ev.lugar)}</p>
        </div>
      `
      )
      .join('');
    pieModalDetalle.innerHTML =
      '<button type="button" class="boton boton-borde" id="botonCerrarTodosEventos">Cerrar</button>';
    document.getElementById('botonCerrarTodosEventos').addEventListener('click', () => cerrarModal(modalDetalle));
    abrirModal(modalDetalle);
  });

  /* Exportar reporte CSV */
  botonExportarReporte.addEventListener('click', () => {
    const encabezados = ['Deportista', 'Tipo', 'Sede', 'Fecha', 'Estado'];
    const filas = estadoTablero.registros.map((r) =>
      [r.deportista, r.tipo, r.sede, r.fecha, r.estado]
        .map((val) => `"${String(val).replace(/"/g, '""')}"`)
        .join(',')
    );
    const contenidoCsv = '\uFEFF' + [encabezados.join(','), ...filas].join('\n');
    const archivo = new Blob([contenidoCsv], { type: 'text/csv;charset=utf-8;' });
    const enlaceUrl = URL.createObjectURL(archivo);
    const enlaceDescarga = document.createElement('a');
    enlaceDescarga.href = enlaceUrl;
    enlaceDescarga.download = 'reporte-liga-mma-boyaca-nov-2026.csv';
    document.body.appendChild(enlaceDescarga);
    enlaceDescarga.click();
    enlaceDescarga.remove();
    URL.revokeObjectURL(enlaceUrl);
    mostrarAviso('Reporte CSV exportado correctamente.');
  });

  /* Inicializar */
  actualizarContadores();
  renderizarTabla();
})();
