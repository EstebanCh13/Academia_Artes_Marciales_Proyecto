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

  const botonAgregarProducto = document.getElementById('botonAgregarProducto');
  const cuerpoTablaInventario = document.getElementById('cuerpoTablaInventario');
  const mensajeTablaVacia = document.getElementById('mensajeTablaVacia');

  const modalProducto = document.getElementById('modalProducto');
  const formularioProducto = document.getElementById('formularioProducto');
  const modalStock = document.getElementById('modalStock');
  const formularioStock = document.getElementById('formularioStock');
  const contenedorAvisos = document.getElementById('contenedorAvisos');

  const estadoTienda = {
    pedidosPendientes: 0,
    ventasMes: 0,
    articulosVendidos: 0,
    productos: []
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
     Indicadores y tabla
     --------------------------------------------------------- */
  function actualizarIndicadores() {
    const activos = estadoTienda.productos.length;
    const promociones = estadoTienda.productos.filter((p) => p.promocion).length;

    document.getElementById('indicadorProductosActivos').textContent = activos;
    document.getElementById('detalleProductos').textContent = `${promociones} con promoción vigente`;
    document.getElementById('indicadorPedidosEntregar').textContent = estadoTienda.pedidosPendientes;
    document.getElementById('indicadorVentasMes').textContent = formatearMoneda(estadoTienda.ventasMes);
    document.getElementById('detalleVentas').textContent = `${estadoTienda.articulosVendidos} artículos vendidos`;
  }

  function renderizarInventario() {
    cuerpoTablaInventario.innerHTML = estadoTienda.productos
      .map((prod) => {
        const esBajoStock = prod.stock <= 5;
        const claseEstado = esBajoStock ? 'estado-bajo' : 'estado-activo';
        const textoEstado = esBajoStock ? 'Bajo stock' : 'Activo';
        const textoAccion = esBajoStock ? 'Reabastecer' : 'Editar stock';

        return `
          <tr data-id="${prod.id}">
            <td class="celda-producto">${escaparHtml(prod.nombre)}</td>
            <td>${escaparHtml(prod.categoria)}</td>
            <td class="celda-precio">${formatearMoneda(prod.precio)}</td>
            <td class="celda-stock ${esBajoStock ? 'stock-bajo' : ''}">${prod.stock} uds</td>
            <td>
              <span class="etiqueta-estado ${claseEstado}">
                <span class="punto-estado"></span>${textoEstado}
              </span>
            </td>
            <td class="columna-accion">
              <button type="button" class="accion-tabla accion-verde" data-accion="stock" data-id="${prod.id}">${textoAccion}</button>
            </td>
          </tr>
        `;
      })
      .join('');

    mensajeTablaVacia.hidden = estadoTienda.productos.length > 0;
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

  [modalProducto, modalStock].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) cerrarModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cerrarModal(modalProducto);
      cerrarModal(modalStock);
      cerrarDesplegables();
    }
  });

  botonAgregarProducto.addEventListener('click', () => {
    formularioProducto.reset();
    document.getElementById('precioProducto').value = '115000';
    document.getElementById('stockProducto').value = '15';
    abrirModal(modalProducto);
    document.getElementById('nombreProducto').focus();
  });

  formularioProducto.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombreProducto').value.trim();
    const categoria = document.getElementById('categoriaProducto').value;
    const precio = Number(document.getElementById('precioProducto').value) || 0;
    const stock = Number(document.getElementById('stockProducto').value) || 0;
    const promocion = document.getElementById('promocionProducto').value === 'si';

    if (!nombre) return;

    estadoTienda.productos.push({
      id: Date.now(),
      nombre,
      categoria,
      precio,
      stock,
      promocion
    });

    actualizarIndicadores();
    renderizarInventario();
    cerrarModal(modalProducto);
    mostrarAviso(`Producto "${nombre}" agregado al inventario.`);
  });

  cuerpoTablaInventario.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-accion="stock"]');
    if (!btn) return;

    const prod = estadoTienda.productos.find((p) => p.id === Number(btn.dataset.id));
    if (!prod) return;

    document.getElementById('idProductoStock').value = String(prod.id);
    document.getElementById('nombreProductoStock').textContent = prod.nombre;
    document.getElementById('nuevoStockProducto').value = prod.stock;
    abrirModal(modalStock);
    document.getElementById('nuevoStockProducto').focus();
  });

  formularioStock.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = Number(document.getElementById('idProductoStock').value);
    const nuevoStock = Math.max(0, Number(document.getElementById('nuevoStockProducto').value) || 0);
    const prod = estadoTienda.productos.find((p) => p.id === id);
    if (!prod) return;

    prod.stock = nuevoStock;
    renderizarInventario();
    cerrarModal(modalStock);
    mostrarAviso(`Stock de "${prod.nombre}" actualizado a ${nuevoStock} uds.`);
  });

  /* Inicializar */
  actualizarIndicadores();
  renderizarInventario();
})();
