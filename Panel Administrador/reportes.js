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

  const modalInforme = document.getElementById('modalInforme');
  const tituloModalInforme = document.getElementById('tituloModalInforme');
  const cuerpoModalInforme = document.getElementById('cuerpoModalInforme');
  const botonDescargarCsv = document.getElementById('botonDescargarCsv');
  const contenedorAvisos = document.getElementById('contenedorAvisos');

  let reporteActual = null;

  const definicionReportes = {
    alumnos: {
      titulo: 'INFORME · ALUMNOS Y MATRÍCULAS',
      archivo: 'reporte-alumnos-matriculas.csv',
      indicadores: [
        ['Total alumnos', '0'],
        ['Matrículas activas', '0'],
        ['Renovaciones', '0'],
        ['Retención mensual', '0.0%']
      ]
    },
    asistencias: {
      titulo: 'INFORME · CONTROL DE ASISTENCIAS',
      archivo: 'reporte-control-asistencias.csv',
      indicadores: [
        ['Asistencia promedio', '0.0%'],
        ['Grupos evaluados', '0'],
        ['Convenios activos', '0'],
        ['Alertas de ausencia', '0']
      ]
    },
    finanzas: {
      titulo: 'INFORME · FINANZAS Y PAGOS',
      archivo: 'reporte-finanzas-pagos.csv',
      indicadores: [
        ['Recaudo mensualidades', '$0 COP'],
        ['Cartera vencida', '$0 COP'],
        ['Ventas indumentaria', '$0 COP'],
        ['Inscripciones', '$0 COP']
      ]
    },
    eventos: {
      titulo: 'INFORME · EVENTOS Y TORNEOS',
      archivo: 'reporte-eventos-torneos.csv',
      indicadores: [
        ['Eventos realizados', '0'],
        ['Participantes inscritos', '0'],
        ['Medallas registradas', '0'],
        ['Categorías activas', '0']
      ]
    },
    deportivas: {
      titulo: 'INFORME · ESTADÍSTICAS DEPORTIVAS',
      archivo: 'reporte-estadisticas-deportivas.csv',
      indicadores: [
        ['Ascensos aprobados', '0'],
        ['Evaluaciones pendientes', '0'],
        ['Deportistas en ranking', '0'],
        ['Grupos competitivos', '0']
      ]
    }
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
     Modales y generación de informes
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

  modalInforme.addEventListener('click', (e) => {
    if (e.target === modalInforme) cerrarModal(modalInforme);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cerrarModal(modalInforme);
      cerrarDesplegables();
    }
  });

  document.querySelectorAll('.boton-informe').forEach((btn) => {
    btn.addEventListener('click', () => {
      const clave = btn.dataset.reporte;
      const informe = definicionReportes[clave];
      if (!informe) return;

      reporteActual = informe;
      tituloModalInforme.textContent = informe.titulo;
      cuerpoModalInforme.innerHTML = `
        <p style="color:var(--color-neutro);font-size:12.2px;">
          Resumen consolidado actual del módulo (sin registros previos):
        </p>
        <dl class="lista-detalles">
          ${informe.indicadores
            .map(([etiqueta, valor]) => `<dt>${escaparHtml(etiqueta)}</dt><dd>${escaparHtml(valor)}</dd>`)
            .join('')}
        </dl>
      `;
      abrirModal(modalInforme);
    });
  });

  botonDescargarCsv.addEventListener('click', () => {
    if (!reporteActual) return;
    const encabezados = ['Indicador', 'Valor'];
    const filas = reporteActual.indicadores.map(([k, v]) => `"${k}","${v}"`);
    const contenidoCsv = '\uFEFF' + [encabezados.join(','), ...filas].join('\n');
    const archivo = new Blob([contenidoCsv], { type: 'text/csv;charset=utf-8;' });
    const enlaceUrl = URL.createObjectURL(archivo);
    const enlaceDescarga = document.createElement('a');
    enlaceDescarga.href = enlaceUrl;
    enlaceDescarga.download = reporteActual.archivo;
    document.body.appendChild(enlaceDescarga);
    enlaceDescarga.click();
    enlaceDescarga.remove();
    URL.revokeObjectURL(enlaceUrl);
    cerrarModal(modalInforme);
    mostrarAviso(`Informe "${reporteActual.archivo}" descargado.`);
  });
})();
