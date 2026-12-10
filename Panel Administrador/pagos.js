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

  const campoBusquedaPago = document.getElementById('campoBusquedaPago');
  const filtroEstadoPago = document.getElementById('filtroEstadoPago');
  const filtroMetodoPago = document.getElementById('filtroMetodoPago');
  const cuerpoTablaPagos = document.getElementById('cuerpoTablaPagos');
  const mensajeTablaVacia = document.getElementById('mensajeTablaVacia');
  const botonExportarHistorial = document.getElementById('botonExportarHistorial');

  const modalComprobante = document.getElementById('modalComprobante');
  const tituloModalComprobante = document.getElementById('tituloModalComprobante');
  const cuerpoModalComprobante = document.getElementById('cuerpoModalComprobante');
  const pieModalComprobante = document.getElementById('pieModalComprobante');
  const contenedorAvisos = document.getElementById('contenedorAvisos');

  const estadoPagos = {
    registros: []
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
     Filtros y tabla de pagos
     --------------------------------------------------------- */
  function obtenerFiltrados() {
    const consulta = normalizarTexto(campoBusquedaPago.value.trim());
    const estadoSeleccionado = filtroEstadoPago.value;
    const metodoSeleccionado = filtroMetodoPago.value;

    return estadoPagos.registros.filter((pago) => {
      const coincideTexto =
        !consulta || normalizarTexto(`${pago.referencia} ${pago.deportista} ${pago.concepto}`).includes(consulta);
      const coincideEstado = estadoSeleccionado === 'todos' || pago.estado === estadoSeleccionado;
      const coincideMetodo = metodoSeleccionado === 'todos' || pago.metodo === metodoSeleccionado;
      return coincideTexto && coincideEstado && coincideMetodo;
    });
  }

  function renderizarTabla() {
    const filtrados = obtenerFiltrados();

    cuerpoTablaPagos.innerHTML = filtrados
      .map((pago) => {
        const claseEstado = pago.estado === 'Aprobado' ? 'estado-aprobado' : 'estado-pendiente';
        const botonComprobante =
          pago.estado === 'Pendiente'
            ? `<button type="button" class="boton-verificar" data-accion="verificar" data-id="${pago.id}">Verificar pago</button>`
            : `<button type="button" class="enlace-recibo" data-accion="recibo" data-id="${pago.id}">Ver recibo</button>`;

        return `
          <tr data-id="${pago.id}">
            <td class="celda-referencia">${escaparHtml(pago.referencia)}</td>
            <td class="celda-deportista">${escaparHtml(pago.deportista)}</td>
            <td>${escaparHtml(pago.concepto)}</td>
            <td>${escaparHtml(pago.metodo)}</td>
            <td class="celda-valor">${formatearMoneda(pago.valor)}</td>
            <td>
              <span class="etiqueta-estado ${claseEstado}">
                <span class="punto-estado"></span>${escaparHtml(pago.estado)}
              </span>
            </td>
            <td class="columna-comprobante">${botonComprobante}</td>
          </tr>
        `;
      })
      .join('');

    mensajeTablaVacia.hidden = filtrados.length > 0;
  }

  [campoBusquedaPago, filtroEstadoPago, filtroMetodoPago].forEach((control) => {
    control.addEventListener('input', renderizarTabla);
    control.addEventListener('change', renderizarTabla);
  });

  /* ---------------------------------------------------------
     Modales y exportación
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

  modalComprobante.addEventListener('click', (e) => {
    if (e.target === modalComprobante) cerrarModal(modalComprobante);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cerrarModal(modalComprobante);
      cerrarDesplegables();
    }
  });

  cuerpoTablaPagos.addEventListener('click', (e) => {
    const boton = e.target.closest('[data-accion]');
    if (!boton) return;

    const pago = estadoPagos.registros.find((p) => p.id === Number(boton.dataset.id));
    if (!pago) return;

    const accion = boton.dataset.accion;
    tituloModalComprobante.textContent = accion === 'verificar' ? 'VERIFICAR PAGO' : 'COMPROBANTE OFICIAL';

    cuerpoModalComprobante.innerHTML = `
      <dl class="lista-detalles">
        <dt>Referencia</dt>
        <dd class="dato-tecnico">${escaparHtml(pago.referencia)}</dd>
        <dt>Deportista</dt>
        <dd>${escaparHtml(pago.deportista)}</dd>
        <dt>Concepto</dt>
        <dd>${escaparHtml(pago.concepto)}</dd>
        <dt>Método</dt>
        <dd>${escaparHtml(pago.metodo)}</dd>
        <dt>Valor</dt>
        <dd class="dato-tecnico">${formatearMoneda(pago.valor)} COP</dd>
        <dt>Estado</dt>
        <dd>${escaparHtml(pago.estado)}</dd>
      </dl>
    `;

    pieModalComprobante.innerHTML =
      '<button type="button" class="boton boton-borde" id="botonCerrarComprobante">Cerrar</button>';

    if (accion === 'verificar') {
      const botonAprobar = document.createElement('button');
      botonAprobar.type = 'button';
      botonAprobar.className = 'boton boton-primario';
      botonAprobar.textContent = 'Aprobar pago';
      botonAprobar.addEventListener('click', () => {
        pago.estado = 'Aprobado';
        renderizarTabla();
        cerrarModal(modalComprobante);
        mostrarAviso(`Pago ${pago.referencia} aprobado correctamente.`);
      });
      pieModalComprobante.appendChild(botonAprobar);
    }

    document.getElementById('botonCerrarComprobante').addEventListener('click', () => cerrarModal(modalComprobante));
    abrirModal(modalComprobante);
  });

  botonExportarHistorial.addEventListener('click', () => {
    const encabezados = ['Referencia', 'Deportista', 'Concepto', 'Método', 'Valor', 'Estado'];
    const filas = estadoPagos.registros.map((p) =>
      [p.referencia, p.deportista, p.concepto, p.metodo, p.valor, p.estado]
        .map((val) => `"${String(val).replace(/"/g, '""')}"`)
        .join(',')
    );
    const contenidoCsv = '\uFEFF' + [encabezados.join(','), ...filas].join('\n');
    const archivo = new Blob([contenidoCsv], { type: 'text/csv;charset=utf-8;' });
    const enlaceUrl = URL.createObjectURL(archivo);
    const enlaceDescarga = document.createElement('a');
    enlaceDescarga.href = enlaceUrl;
    enlaceDescarga.download = 'historial-pagos-liga-mma.csv';
    document.body.appendChild(enlaceDescarga);
    enlaceDescarga.click();
    enlaceDescarga.remove();
    URL.revokeObjectURL(enlaceUrl);
    mostrarAviso('Historial de pagos exportado correctamente.');
  });

  /* Inicializar */
  renderizarTabla();
})();
