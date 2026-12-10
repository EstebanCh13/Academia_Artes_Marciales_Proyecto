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

  const nombreInstitucional = document.getElementById('nombreInstitucional');
  const correoOficial = document.getElementById('correoOficial');
  const valorMensualidadBase = document.getElementById('valorMensualidadBase');
  const diaLimitePago = document.getElementById('diaLimitePago');
  const interruptorTransicion = document.getElementById('interruptorTransicion');
  const botonGuardarConfiguracion = document.getElementById('botonGuardarConfiguracion');
  const contenedorAvisos = document.getElementById('contenedorAvisos');

  const CLAVE_ALMACENAMIENTO = 'liga_mma_configuracion_panel';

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
     Parámetros y guardado local
     --------------------------------------------------------- */
  interruptorTransicion.addEventListener('click', () => {
    const activo = interruptorTransicion.classList.toggle('activo');
    interruptorTransicion.setAttribute('aria-checked', String(activo));
  });

  function cargarConfiguracionGuardada() {
    try {
      const guardado = localStorage.getItem(CLAVE_ALMACENAMIENTO);
      if (!guardado) return;
      const datos = JSON.parse(guardado);
      if (typeof datos.nombre === 'string') nombreInstitucional.value = datos.nombre;
      if (typeof datos.correo === 'string') correoOficial.value = datos.correo;
      if (datos.mensualidad !== undefined) valorMensualidadBase.value = datos.mensualidad;
      if (datos.diaLimite !== undefined) diaLimitePago.value = datos.diaLimite;
      if (datos.transicionAutomatica) {
        interruptorTransicion.classList.add('activo');
        interruptorTransicion.setAttribute('aria-checked', 'true');
      }
    } catch {
      /* Ignorar si el almacenamiento no está disponible */
    }
  }

  botonGuardarConfiguracion.addEventListener('click', () => {
    const configuracion = {
      nombre: nombreInstitucional.value.trim(),
      correo: correoOficial.value.trim(),
      mensualidad: Number(valorMensualidadBase.value) || 0,
      diaLimite: Number(diaLimitePago.value) || 0,
      transicionAutomatica: interruptorTransicion.classList.contains('activo')
    };

    try {
      localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(configuracion));
    } catch {
      /* Ignorar si el almacenamiento no está disponible */
    }

    mostrarAviso('Parámetros generales guardados correctamente.');
  });

  /* Inicializar */
  cargarConfiguracionGuardada();
})();
