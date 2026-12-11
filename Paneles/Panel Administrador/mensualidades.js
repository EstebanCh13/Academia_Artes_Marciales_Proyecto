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

  const campoBusquedaMensualidad = document.getElementById('campoBusquedaMensualidad');
  const filtroSede = document.getElementById('filtroSede');
  const filtroEstado = document.getElementById('filtroEstado');
  const cuerpoTablaMensualidades = document.getElementById('cuerpoTablaMensualidades');
  const mensajeTablaVacia = document.getElementById('mensajeTablaVacia');

  const botonGenerarMensualidades = document.getElementById('botonGenerarMensualidades');
  const modalGenerarCobro = document.getElementById('modalGenerarCobro');
  const formularioGenerarCobro = document.getElementById('formularioGenerarCobro');
  const modalDetalleCobro = document.getElementById('modalDetalleCobro');
  const cuerpoModalDetalle = document.getElementById('cuerpoModalDetalle');
  const pieModalDetalle = document.getElementById('pieModalDetalle');
  const contenedorAvisos = document.getElementById('contenedorAvisos');

  const estadoMensualidades = {
    pagadas: 0,
    totalRecaudado: 0,
    pendientes: 0,
    vencidas: 0,
    totalMora: 0,
    cobros: []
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

  function formatearMoneda(valor) {
    return '$' + Number(valor).toLocaleString('es-CO');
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
     Indicadores y tabla
     --------------------------------------------------------- */
  function actualizarIndicadores() {
    document.getElementById('indicadorPagadas').textContent = estadoMensualidades.pagadas;
    document.getElementById('detallePagadas').textContent =
      `${formatearMoneda(estadoMensualidades.totalRecaudado)} COP recaudados`;

    document.getElementById('indicadorPendientes').textContent = estadoMensualidades.pendientes;
    document.getElementById('indicadorVencidas').textContent = estadoMensualidades.vencidas;
    document.getElementById('detalleVencidas').textContent =
      `${formatearMoneda(estadoMensualidades.totalMora)} COP en mora`;
  }

  function obtenerClaseEstado(estado) {
    if (estado === 'Pendiente') return 'estado-pendiente';
    if (estado === 'Pagado') return 'estado-pagado';
    return 'estado-vencido';
  }

  function renderizarTabla() {
    const consulta = normalizarTexto(campoBusquedaMensualidad.value.trim());
    const sedeSeleccionada = filtroSede.value;
    const estadoSeleccionado = filtroEstado.value;

    const filtrados = estadoMensualidades.cobros.filter((cobro) => {
      const coincideTexto =
        !consulta || normalizarTexto(`${cobro.alumno} ${cobro.sede} ${cobro.periodo}`).includes(consulta);
      const coincideSede = sedeSeleccionada === 'todas' || cobro.sede === sedeSeleccionada;
      const coincideEstado = estadoSeleccionado === 'todos' || cobro.estado === estadoSeleccionado;
      return coincideTexto && coincideSede && coincideEstado;
    });

    cuerpoTablaMensualidades.innerHTML = filtrados
      .map(
        (cobro) => `
        <tr data-id="${cobro.id}">
          <td class="celda-alumno">${escaparHtml(cobro.alumno)}</td>
          <td>${escaparHtml(cobro.sede)}</td>
          <td>${escaparHtml(cobro.periodo)}</td>
          <td class="celda-vencimiento ${cobro.estado === 'Vencido' ? 'vencimiento-alerta' : ''}">${escaparHtml(cobro.vencimiento)}</td>
          <td class="celda-valor">${formatearMoneda(cobro.valor)}</td>
          <td>
            <span class="etiqueta-estado ${obtenerClaseEstado(cobro.estado)}">
              <span class="punto-estado"></span>${escaparHtml(cobro.estado)}
            </span>
          </td>
        </tr>
      `
      )
      .join('');

    mensajeTablaVacia.hidden = filtrados.length > 0;
  }

  [campoBusquedaMensualidad, filtroSede, filtroEstado].forEach((control) => {
    control.addEventListener('input', renderizarTabla);
    control.addEventListener('change', renderizarTabla);
  });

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

  [modalGenerarCobro, modalDetalleCobro].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) cerrarModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cerrarModal(modalGenerarCobro);
      cerrarModal(modalDetalleCobro);
      cerrarDesplegables();
    }
  });

  botonGenerarMensualidades.addEventListener('click', () => {
    formularioGenerarCobro.reset();
    document.getElementById('vencimientoCobro').value = '30 Nov 2026';
    document.getElementById('valorCobro').value = '120000';
    abrirModal(modalGenerarCobro);
    document.getElementById('alumnoCobro').focus();
  });

  formularioGenerarCobro.addEventListener('submit', (e) => {
    e.preventDefault();
    const alumno = document.getElementById('alumnoCobro').value.trim();
    const sede = document.getElementById('sedeCobro').value;
    const periodo = document.getElementById('periodoCobro').value;
    const vencimiento = document.getElementById('vencimientoCobro').value.trim();
    const valor = Number(document.getElementById('valorCobro').value) || 120000;

    if (!alumno) return;

    estadoMensualidades.cobros.unshift({
      id: Date.now(),
      alumno,
      sede,
      periodo,
      vencimiento,
      valor,
      estado: 'Pendiente'
    });

    estadoMensualidades.pendientes += 1;
    actualizarIndicadores();
    renderizarTabla();
    cerrarModal(modalGenerarCobro);
    mostrarAviso(`Mensualidad generada para ${alumno} (${formatearMoneda(valor)}).`);
  });

  /* Detalle de mensualidad al hacer clic en una fila */
  cuerpoTablaMensualidades.addEventListener('click', (e) => {
    const fila = e.target.closest('tr[data-id]');
    if (!fila) return;
    const cobro = estadoMensualidades.cobros.find((c) => c.id === Number(fila.dataset.id));
    if (!cobro) return;

    cuerpoModalDetalle.innerHTML = `
      <dl class="lista-detalles">
        <dt>Alumno</dt>
        <dd>${escaparHtml(cobro.alumno)}</dd>
        <dt>Sede</dt>
        <dd>${escaparHtml(cobro.sede)}</dd>
        <dt>Periodo</dt>
        <dd>${escaparHtml(cobro.periodo)}</dd>
        <dt>Vencimiento</dt>
        <dd class="dato-tecnico">${escaparHtml(cobro.vencimiento)}</dd>
        <dt>Valor</dt>
        <dd class="dato-tecnico">${formatearMoneda(cobro.valor)} COP</dd>
        <dt>Estado</dt>
        <dd>${escaparHtml(cobro.estado)}</dd>
      </dl>
    `;

    pieModalDetalle.innerHTML =
      '<button type="button" class="boton boton-borde" id="botonCerrarDetalle">Cerrar</button>';

    if (cobro.estado !== 'Pagado') {
      const botonPagar = document.createElement('button');
      botonPagar.type = 'button';
      botonPagar.className = 'boton boton-primario';
      botonPagar.textContent = 'Registrar pago';
      botonPagar.addEventListener('click', () => {
        if (cobro.estado === 'Pendiente') {
          estadoMensualidades.pendientes = Math.max(0, estadoMensualidades.pendientes - 1);
        } else if (cobro.estado === 'Vencido') {
          estadoMensualidades.vencidas = Math.max(0, estadoMensualidades.vencidas - 1);
          estadoMensualidades.totalMora = Math.max(0, estadoMensualidades.totalMora - cobro.valor);
        }
        cobro.estado = 'Pagado';
        estadoMensualidades.pagadas += 1;
        estadoMensualidades.totalRecaudado += cobro.valor;
        actualizarIndicadores();
        renderizarTabla();
        cerrarModal(modalDetalleCobro);
        mostrarAviso(`Pago registrado para ${cobro.alumno}.`);
      });
      pieModalDetalle.appendChild(botonPagar);
    }

    document.getElementById('botonCerrarDetalle').addEventListener('click', () => cerrarModal(modalDetalleCobro));
    abrirModal(modalDetalleCobro);
  });

  /* Inicializar */
  actualizarIndicadores();
  renderizarTabla();
})();
