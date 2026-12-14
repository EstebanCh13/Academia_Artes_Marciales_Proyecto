/* ==========================================================
   LIGA MMA DE BOYACÁ
   ASCENSOS Y NIVELES - PANEL ALUMNO | JAVASCRIPT
   Contiene únicamente las interacciones de la pantalla.
   ========================================================== */

/**
 * Abre o cierra el menú lateral en dispositivos móviles.
 */
function alternarMenuMovil() {
  var barraLateral = document.getElementById("barra-lateral");
  var fondoSuperpuesto = document.getElementById("fondo-barra-lateral");

  if (!barraLateral || !fondoSuperpuesto) return;

  barraLateral.classList.toggle("-translate-x-full");
  fondoSuperpuesto.classList.toggle("hidden");
}

/**
 * Contrae o expande el menú lateral en pantallas de escritorio.
 */
function alternarMenuEscritorio() {
  var barraLateral = document.getElementById("barra-lateral");
  if (!barraLateral) return;

  var etiquetas = barraLateral.querySelectorAll(".barra-lateral-etiqueta");
  var estaContraida = barraLateral.classList.contains("w-20");

  if (estaContraida) {
    barraLateral.classList.remove("w-20");
    barraLateral.classList.add("w-64");
    etiquetas.forEach(function (elemento) {
      elemento.classList.remove("hidden");
    });
  } else {
    barraLateral.classList.remove("w-64");
    barraLateral.classList.add("w-20");
    etiquetas.forEach(function (elemento) {
      elemento.classList.add("hidden");
    });
  }
}

/**
 * Muestra u oculta un menú desplegable y cierra el otro si está abierto.
 * @param {string} identificador - Identificador del menú desplegable.
 */
function alternarMenuDesplegable(identificador) {
  ["menu-notificaciones", "menu-perfil"].forEach(function (otro) {
    if (otro !== identificador) {
      var otroMenu = document.getElementById(otro);
      if (otroMenu) otroMenu.classList.add("hidden");
    }
  });

  var menuObjetivo = document.getElementById(identificador);
  if (menuObjetivo) menuObjetivo.classList.toggle("hidden");
}