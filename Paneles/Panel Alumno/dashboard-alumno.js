/* ==========================================================
   LIGA MMA DE BOYACÁ
   DASHBOARD ALUMNO - JAVASCRIPT
   Contiene únicamente la lógica de interacción de la vista.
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
  var botonAlternar = document.getElementById("boton-menu-escritorio");

  if (!barraLateral) return;

  var etiquetas = barraLateral.querySelectorAll(".barra-lateral-etiqueta");
  var estaContraida = barraLateral.classList.contains("w-20");

  barraLateral.classList.toggle("w-20", !estaContraida);
  barraLateral.classList.toggle("w-64", estaContraida);

  etiquetas.forEach(function (etiqueta) {
    etiqueta.classList.toggle("hidden", !estaContraida);
  });

  if (botonAlternar) {
    botonAlternar.setAttribute("aria-expanded", String(estaContraida));
  }
}

/**
 * Cierra todos los menús desplegables abiertos excepto el indicado.
 * @param {string} [identificadorExcluido] - Identificador del menú que no se debe cerrar.
 */
function cerrarMenusDesplegables(identificadorExcluido) {
  var menus = document.querySelectorAll(".menu-desplegable");

  menus.forEach(function (menu) {
    if (menu.id !== identificadorExcluido) {
      menu.classList.add("hidden");
    }
  });
}

/**
 * Muestra u oculta un menú desplegable y cierra cualquier otro abierto.
 * @param {string} identificador - Identificador del menú que se desea alternar.
 * @param {Event} [evento] - Evento de clic para evitar el cierre inmediato.
 */
function alternarMenuDesplegable(identificador, evento) {
  if (evento) {
    evento.stopPropagation();
  }

  var menuDesplegable = document.getElementById(identificador);
  if (!menuDesplegable) return;

  cerrarMenusDesplegables(identificador);
  menuDesplegable.classList.toggle("hidden");
}

/* Cierra los menús desplegables al hacer clic fuera o al presionar Escape */
document.addEventListener("click", function (evento) {
  if (!evento.target.closest(".contenedor-desplegable")) {
    cerrarMenusDesplegables();
  }
});

document.addEventListener("keydown", function (evento) {
  if (evento.key === "Escape") {
    cerrarMenusDesplegables();
  }
});