// Espera a que toda la estructura HTML esté lista antes de ejecutar la lógica de acceso
document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const CLAVE_RECORDAR = 'ligaMmaBoyaca_recordarUsuario';
    const CARACTERES_CAPTCHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const LONGITUD_CAPTCHA = 5;

    // Referencias principales del DOM
    const elementos = {
        etiquetaLateral: document.getElementById('textoEtiquetaLateral'),
        tituloLateral: document.getElementById('tituloLateral'),
        descripcionLateral: document.getElementById('descripcionLateral'),
        vistaIniciarSesion: document.getElementById('vistaIniciarSesion'),
        vistaRecuperarClave: document.getElementById('vistaRecuperarClave'),
        vistaSesionIniciada: document.getElementById('vistaSesionIniciada'),
        formularioAcceso: document.getElementById('formularioAcceso'),
        alertaLogin: document.getElementById('alertaLogin'),
        identificadorLogin: document.getElementById('identificadorLogin'),
        claveAcceso: document.getElementById('claveAcceso'),
        toggleClaveAcceso: document.getElementById('toggleClaveAcceso'),
        recordarUsuario: document.getElementById('recordarUsuario'),
        canvasCaptchaLogin: document.getElementById('canvasCaptchaLogin'),
        inputCaptchaLogin: document.getElementById('inputCaptchaLogin'),
        recargarCaptchaLogin: document.getElementById('recargarCaptchaLogin'),
        irARecuperar: document.getElementById('irARecuperar'),
        volverALogin: document.getElementById('volverALogin'),
        formularioRecuperar: document.getElementById('formularioRecuperarAcceso'),
        alertaRecuperar: document.getElementById('alertaRecuperar'),
        correoRecuperacion: document.getElementById('correoRecuperacion'),
        canvasCaptchaRecuperar: document.getElementById('canvasCaptchaRecuperar'),
        inputCaptchaRecuperar: document.getElementById('inputCaptchaRecuperar'),
        recargarCaptchaRecuperar: document.getElementById('recargarCaptchaRecuperar'),
        cajaConfirmacionRecuperar: document.getElementById('cajaConfirmacionRecuperar'),
        mensajeConfirmacionRecuperar: document.getElementById('mensajeConfirmacionRecuperar'),
        botonVolverDesdeConfirmacion: document.getElementById('botonVolverDesdeConfirmacion'),
        botonReenviarEnlace: document.getElementById('botonReenviarEnlace'),
        tituloBienvenidaAcceso: document.getElementById('tituloBienvenidaAcceso'),
        mensajeBienvenidaAcceso: document.getElementById('mensajeBienvenidaAcceso'),
        fichaSesionDetalle: document.getElementById('fichaSesionDetalle'),
        botonCerrarSesionDemo: document.getElementById('botonCerrarSesionDemo')
    };

    const estado = {
        codigosCaptcha: {
            login: '',
            recuperar: ''
        },
        correoRecuperacionEnviado: '',
        temporizadorReenvio: null
    };

    // Limpia espacios y caracteres separadores en documentos
    const normalizarDocumento = (valor) => String(valor || '').replace(/[.\s-]/g, '').trim();

    // Valida correo electrónico estándar
    const esCorreoValido = (valor) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(valor || '').trim());

    // Valida documento numérico colombiano o correo válido
    const esIdentificadorValido = (valor) => {
        const limpio = String(valor || '').trim();
        if (!limpio) return false;
        if (limpio.includes('@')) return esCorreoValido(limpio);
        return /^\d{5,15}$/.test(normalizarDocumento(limpio));
    };

    // Muestra u oculta error específico en un campo
    const mostrarErrorCampo = (idCampo, mensaje) => {
        const campo = document.getElementById(idCampo);
        const nodoError = document.getElementById(`error-${idCampo}`);
        if (campo) campo.classList.toggle('invalido', Boolean(mensaje));
        if (nodoError) {
            nodoError.textContent = mensaje || '';
            nodoError.classList.toggle('visible', Boolean(mensaje));
        }
    };

    // Muestra u oculta una alerta superior en el formulario
    const mostrarAlerta = (nodoAlerta, mensaje) => {
        if (!nodoAlerta) return;
        if (!mensaje) {
            nodoAlerta.hidden = true;
            nodoAlerta.textContent = '';
            return;
        }
        nodoAlerta.className = 'alerta-formulario error';
        nodoAlerta.innerHTML = '';
        const icono = document.createElement('i');
        icono.className = 'fas fa-circle-exclamation';
        icono.setAttribute('aria-hidden', 'true');
        nodoAlerta.append(icono, document.createTextNode(mensaje));
        nodoAlerta.hidden = false;
    };

    // Genera un código CAPTCHA aleatorio legible y lo dibuja sobre el lienzo correspondiente
    const generarCaptcha = (tipo) => {
        let codigo = '';
        for (let i = 0; i < LONGITUD_CAPTCHA; i += 1) {
            const indice = Math.floor(Math.random() * CARACTERES_CAPTCHA.length);
            codigo += CARACTERES_CAPTCHA[indice];
        }
        estado.codigosCaptcha[tipo] = codigo;

        const canvas = tipo === 'login' ? elementos.canvasCaptchaLogin : elementos.canvasCaptchaRecuperar;
        const input = tipo === 'login' ? elementos.inputCaptchaLogin : elementos.inputCaptchaRecuperar;

        if (input) {
            input.value = '';
            mostrarErrorCampo(input.id, '');
        }

        if (!canvas || typeof canvas.getContext !== 'function') return codigo;
        const ctx = canvas.getContext('2d');
        if (!ctx) return codigo;

        const ancho = canvas.width;
        const alto = canvas.height;

        // Fondo oscuro deportivo con degradado sutil
        const gradiente = ctx.createLinearGradient(0, 0, ancho, alto);
        gradiente.addColorStop(0, '#0a120d');
        gradiente.addColorStop(1, '#14241a');
        ctx.fillStyle = gradiente;
        ctx.fillRect(0, 0, ancho, alto);

        // Líneas de interferencia suaves para dificultar lectura automatizada
        for (let i = 0; i < 5; i += 1) {
            ctx.strokeStyle = i % 2 === 0 ? 'rgba(46, 204, 113, 0.28)' : 'rgba(252, 209, 22, 0.22)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(Math.random() * 35, Math.random() * alto);
            ctx.bezierCurveTo(
                ancho * 0.35, Math.random() * alto,
                ancho * 0.65, Math.random() * alto,
                ancho - Math.random() * 20, Math.random() * alto
            );
            ctx.stroke();
        }

        // Puntos discretos de ruido
        for (let p = 0; p < 28; p += 1) {
            ctx.fillStyle = 'rgba(255, 255, 255, 0.16)';
            ctx.fillRect(Math.random() * ancho, Math.random() * alto, 1.5, 1.5);
        }

        // Dibuja cada carácter con rotación leve y alto contraste
        const coloresLetras = ['#ffffff', '#86efac', '#FCD116', '#e2e8f0'];
        const pasoX = (ancho - 24) / LONGITUD_CAPTCHA;

        for (let i = 0; i < codigo.length; i += 1) {
            ctx.save();
            const x = 18 + i * pasoX + pasoX * 0.25;
            const y = alto * 0.66 + (Math.random() * 6 - 3);
            const angulo = (Math.random() - 0.5) * 0.38;

            ctx.translate(x, y);
            ctx.rotate(angulo);
            ctx.font = 'bold 23px Oswald, Montserrat, sans-serif';
            ctx.fillStyle = coloresLetras[i % coloresLetras.length];
            ctx.textAlign = 'center';
            ctx.fillText(codigo[i], 0, 0);
            ctx.restore();
        }

        return codigo;
    };

    // Verifica el código ingresado en el CAPTCHA y lo regenera si falla
    const validarCaptcha = (tipo, inputEl) => {
        const ingresado = String(inputEl?.value || '').trim().toUpperCase();
        const esperado = estado.codigosCaptcha[tipo];

        if (!ingresado) {
            mostrarErrorCampo(inputEl.id, 'Escribe el código de seguridad.');
            return false;
        }
        if (ingresado !== esperado) {
            generarCaptcha(tipo);
            mostrarErrorCampo(inputEl.id, 'Código incorrecto. Intenta con el nuevo código.');
            return false;
        }

        mostrarErrorCampo(inputEl.id, '');
        return true;
    };

    // Cambia entre las vistas del panel y actualiza el titular lateral izquierdo
    const cambiarVista = (vista) => {
        const esLogin = vista === 'login';
        const esRecuperar = vista === 'recuperar';
        const esExito = vista === 'exito';

        if (elementos.vistaIniciarSesion) elementos.vistaIniciarSesion.hidden = !esLogin;
        if (elementos.vistaRecuperarClave) elementos.vistaRecuperarClave.hidden = !esRecuperar;
        if (elementos.vistaSesionIniciada) elementos.vistaSesionIniciada.hidden = !esExito;

        mostrarAlerta(elementos.alertaLogin, '');
        mostrarAlerta(elementos.alertaRecuperar, '');

        if (esLogin) {
            if (elementos.etiquetaLateral) elementos.etiquetaLateral.textContent = 'PANEL OFICIAL';
            if (elementos.tituloLateral) elementos.tituloLateral.innerHTML = 'ENTRA A<br><span>TU ESQUINA</span>';
            if (elementos.descripcionLateral) {
                elementos.descripcionLateral.textContent =
                    'Administradores, maestros, alumnos y aspirantes ingresan desde aquí para seguir su camino en la Liga.';
            }
            generarCaptcha('login');
        } else if (esRecuperar) {
            if (elementos.etiquetaLateral) elementos.etiquetaLateral.textContent = 'RECUPERAR ACCESO';
            if (elementos.tituloLateral) elementos.tituloLateral.innerHTML = 'LEVÁNTATE<br><span>Y VUELVE</span>';
            if (elementos.descripcionLateral) {
                elementos.descripcionLateral.textContent =
                    'Te enviaremos un enlace seguro a tu correo para que crees una nueva contraseña.';
            }
            if (elementos.formularioRecuperar) elementos.formularioRecuperar.hidden = false;
            if (elementos.cajaConfirmacionRecuperar) elementos.cajaConfirmacionRecuperar.hidden = true;
            generarCaptcha('recuperar');
        } else if (esExito) {
            if (elementos.etiquetaLateral) elementos.etiquetaLateral.textContent = 'SESIÓN ACTIVA';
            if (elementos.tituloLateral) elementos.tituloLateral.innerHTML = 'LISTO PARA<br><span>ENTRENAR</span>';
        }
    };

    // Alterna la visibilidad de la contraseña
    const inicializarToggleClave = () => {
        if (!elementos.toggleClaveAcceso || !elementos.claveAcceso) return;

        elementos.toggleClaveAcceso.addEventListener('click', () => {
            const mostrar = elementos.claveAcceso.type === 'password';
            elementos.claveAcceso.type = mostrar ? 'text' : 'password';
            elementos.toggleClaveAcceso.setAttribute('aria-pressed', String(mostrar));

            const icono = elementos.toggleClaveAcceso.querySelector('i');
            if (icono) {
                icono.className = mostrar ? 'far fa-eye-slash' : 'far fa-eye';
            }
        });
    };

    // Carga o guarda el usuario recordado de manera segura
    const cargarUsuarioRecordado = () => {
        try {
            const guardado = window.localStorage?.getItem(CLAVE_RECORDAR);
            if (guardado && elementos.identificadorLogin && elementos.recordarUsuario) {
                elementos.identificadorLogin.value = guardado;
                elementos.recordarUsuario.checked = true;
            }
        } catch {
            // Ignorar si localStorage no está disponible
        }
    };

    const gestionarUsuarioRecordado = (identificador) => {
        try {
            if (elementos.recordarUsuario?.checked) {
                window.localStorage?.setItem(CLAVE_RECORDAR, identificador);
            } else {
                window.localStorage?.removeItem(CLAVE_RECORDAR);
            }
        } catch {
            // Ignorar si localStorage no está disponible
        }
    };

    // Determina el perfil orientativo según el identificador ingresado para el resumen visual
    const detectarPerfilVisual = (identificador) => {
        const texto = String(identificador || '').toLowerCase();
        if (texto.includes('admin') || texto.includes('director')) return 'Administrador';
        if (texto.includes('maestro') || texto.includes('profesor') || texto.includes('coach')) return 'Maestro';
        return 'Deportista / Aspirante';
    };

    // Procesa el formulario de Iniciar Sesión con validaciones completas y CAPTCHA
    const manejarInicioSesion = (evento) => {
        evento.preventDefault();
        mostrarAlerta(elementos.alertaLogin, '');

        const identificador = elementos.identificadorLogin?.value.trim() || '';
        const clave = elementos.claveAcceso?.value || '';
        let esValido = true;

        if (!esIdentificadorValido(identificador)) {
            mostrarErrorCampo('identificadorLogin', 'Ingresa un documento válido (mín. 5 dígitos) o un correo electrónico.');
            esValido = false;
        } else {
            mostrarErrorCampo('identificadorLogin', '');
        }

        if (clave.length < 6) {
            mostrarErrorCampo('claveAcceso', 'La contraseña debe tener al menos 6 caracteres.');
            esValido = false;
        } else {
            mostrarErrorCampo('claveAcceso', '');
        }

        if (!validarCaptcha('login', elementos.inputCaptchaLogin)) {
            esValido = false;
        }

        if (!esValido) {
            mostrarAlerta(elementos.alertaLogin, 'Revisa los campos marcados antes de ingresar.');
            return;
        }

        gestionarUsuarioRecordado(identificador);
        const perfil = detectarPerfilVisual(identificador);

        if (elementos.tituloBienvenidaAcceso) {
            elementos.tituloBienvenidaAcceso.textContent = '¡ACCESO VALIDADO!';
        }
        if (elementos.mensajeBienvenidaAcceso) {
            elementos.mensajeBienvenidaAcceso.textContent =
                'Tus credenciales y verificación de seguridad se validaron correctamente.';
        }

        if (elementos.fichaSesionDetalle) {
            elementos.fichaSesionDetalle.innerHTML = '';
            const filas = [
                { etiqueta: 'Usuario', valor: identificador },
                { etiqueta: 'Perfil detectado', valor: perfil },
                { etiqueta: 'Estado de seguridad', valor: 'CAPTCHA verificado' }
            ];
            filas.forEach((fila) => {
                const div = document.createElement('div');
                const span = document.createElement('span');
                span.textContent = fila.etiqueta;
                const strong = document.createElement('strong');
                strong.textContent = fila.valor;
                div.append(span, strong);
                elementos.fichaSesionDetalle.appendChild(div);
            });
        }

        cambiarVista('exito');
    };

    // Inicia cuenta regresiva para el botón de reenviar enlace de recuperación
    const iniciarTemporizadorReenvio = () => {
        if (!elementos.botonReenviarEnlace) return;
        if (estado.temporizadorReenvio) clearInterval(estado.temporizadorReenvio);

        let segundos = 30;
        elementos.botonReenviarEnlace.disabled = true;
        elementos.botonReenviarEnlace.textContent = `Reenviar enlace (${segundos}s)`;

        estado.temporizadorReenvio = setInterval(() => {
            segundos -= 1;
            if (segundos <= 0) {
                clearInterval(estado.temporizadorReenvio);
                estado.temporizadorReenvio = null;
                elementos.botonReenviarEnlace.disabled = false;
                elementos.botonReenviarEnlace.textContent = 'Reenviar enlace';
            } else {
                elementos.botonReenviarEnlace.textContent = `Reenviar enlace (${segundos}s)`;
            }
        }, 1000);
    };

    // Procesa el formulario de Recuperar Contraseña con validación de correo y CAPTCHA
    const manejarRecuperacion = (evento) => {
        evento.preventDefault();
        mostrarAlerta(elementos.alertaRecuperar, '');

        const correo = elementos.correoRecuperacion?.value.trim() || '';
        let esValido = true;

        if (!esCorreoValido(correo)) {
            mostrarErrorCampo('correoRecuperacion', 'Ingresa un correo electrónico registrado válido.');
            esValido = false;
        } else {
            mostrarErrorCampo('correoRecuperacion', '');
        }

        if (!validarCaptcha('recuperar', elementos.inputCaptchaRecuperar)) {
            esValido = false;
        }

        if (!esValido) {
            mostrarAlerta(elementos.alertaRecuperar, 'Completa correctamente el correo y el código CAPTCHA.');
            return;
        }

        estado.correoRecuperacionEnviado = correo;
        if (elementos.mensajeConfirmacionRecuperar) {
            elementos.mensajeConfirmacionRecuperar.textContent =
                `Enviamos instrucciones seguras de restablecimiento a ${correo}. Revisa tu bandeja de entrada o spam.`;
        }

        if (elementos.formularioRecuperar) elementos.formularioRecuperar.hidden = true;
        if (elementos.cajaConfirmacionRecuperar) elementos.cajaConfirmacionRecuperar.hidden = false;
        iniciarTemporizadorReenvio();
    };

    // Limpieza en tiempo real de errores al escribir
    ['identificadorLogin', 'claveAcceso', 'inputCaptchaLogin', 'correoRecuperacion', 'inputCaptchaRecuperar'].forEach((id) => {
        const campo = document.getElementById(id);
        if (campo) {
            campo.addEventListener('input', () => mostrarErrorCampo(id, ''));
        }
    });

    // Eventos de cambio de vista, CAPTCHA, formularios y sesión
    if (elementos.irARecuperar) {
        elementos.irARecuperar.addEventListener('click', () => {
            const posibleCorreo = elementos.identificadorLogin?.value.trim() || '';
            if (esCorreoValido(posibleCorreo) && elementos.correoRecuperacion) {
                elementos.correoRecuperacion.value = posibleCorreo;
            }
            cambiarVista('recuperar');
        });
    }

    if (elementos.volverALogin) {
        elementos.volverALogin.addEventListener('click', () => cambiarVista('login'));
    }

    if (elementos.botonVolverDesdeConfirmacion) {
        elementos.botonVolverDesdeConfirmacion.addEventListener('click', () => cambiarVista('login'));
    }

    if (elementos.recargarCaptchaLogin) {
        elementos.recargarCaptchaLogin.addEventListener('click', () => generarCaptcha('login'));
    }

    if (elementos.recargarCaptchaRecuperar) {
        elementos.recargarCaptchaRecuperar.addEventListener('click', () => generarCaptcha('recuperar'));
    }

    if (elementos.formularioAcceso) {
        elementos.formularioAcceso.addEventListener('submit', manejarInicioSesion);
    }

    if (elementos.formularioRecuperar) {
        elementos.formularioRecuperar.addEventListener('submit', manejarRecuperacion);
    }

    if (elementos.botonReenviarEnlace) {
        elementos.botonReenviarEnlace.addEventListener('click', () => {
            if (!estado.correoRecuperacionEnviado) return;
            if (elementos.mensajeConfirmacionRecuperar) {
                elementos.mensajeConfirmacionRecuperar.textContent =
                    `Reenviamos un nuevo enlace de recuperación a ${estado.correoRecuperacionEnviado}.`;
            }
            iniciarTemporizadorReenvio();
        });
    }

    if (elementos.botonCerrarSesionDemo) {
        elementos.botonCerrarSesionDemo.addEventListener('click', () => {
            if (elementos.claveAcceso) elementos.claveAcceso.value = '';
            cambiarVista('login');
        });
    }

    // Inicialización automática según parámetro de URL (?vista=recuperar)
    inicializarToggleClave();
    cargarUsuarioRecordado();

    const params = new URLSearchParams(window.location.search);
    if (params.get('vista') === 'recuperar') {
        cambiarVista('recuperar');
    } else {
        cambiarVista('login');
    }
});
