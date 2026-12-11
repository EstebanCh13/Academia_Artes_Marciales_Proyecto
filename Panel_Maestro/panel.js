/* ==========================================================================
   PANEL MAESTRO — CONTROLADOR PRINCIPAL Y ROUTER SPA
   ========================================================================== */
(() => {
    const appShell = document.getElementById('appShell');
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebarBackdrop = document.getElementById('sidebarBackdrop');

    const navItems = document.querySelectorAll('.sidebar-nav .nav-item[data-section]');
    const topbarTitle = document.getElementById('topbarTitle');
    const viewDashboard = document.getElementById('view-dashboard');
    const viewAlumnos = document.getElementById('view-alumnos');
    const viewGrupos = document.getElementById('view-grupos');
    const viewAsistencias = document.getElementById('view-asistencias');
    const viewSeguimiento = document.getElementById('view-seguimiento');
    const viewPlaceholder = document.getElementById('view-placeholder');
    const placeholderTitle = document.getElementById('placeholderTitle');
    const placeholderDescription = document.getElementById('placeholderDescription');

    const btnNotifications = document.getElementById('btnNotifications');
    const notificationsPanel = document.getElementById('notificationsPanel');
    const notificationCount = document.getElementById('notificationCount');
    const btnMarkRead = document.getElementById('btnMarkRead');

    const btnUserMenu = document.getElementById('btnUserMenu');
    const userDropdown = document.getElementById('userDropdown');

    const quickModal = document.getElementById('quickModal');
    const quickModalTitle = document.getElementById('quickModalTitle');
    const quickModalBody = document.getElementById('quickModalBody');
    const quickModalClose = document.getElementById('quickModalClose');
    const quickModalCancel = document.getElementById('quickModalCancel');
    const quickModalConfirm = document.getElementById('quickModalConfirm');
    const toastRegion = document.getElementById('toastRegion');

    let activeModalHandler = null;

    const SECTIONS = {
        dashboard: { title: 'DASHBOARD TÉCNICO', el: viewDashboard },
        alumnos: { title: 'MIS ALUMNOS', el: viewAlumnos },
        grupos: { title: 'MIS GRUPOS', el: viewGrupos },
        asistencias: { title: 'ASISTENCIAS', el: viewAsistencias },
        seguimiento: { title: 'SEGUIMIENTO DEPORTIVO', el: viewSeguimiento },
        ascensos: { title: 'ASCENSOS Y NIVELES', el: viewPlaceholder },
        eventos: { title: 'EVENTOS Y TORNEOS', el: viewPlaceholder },
        sedes: { title: 'MIS SEDES Y CONVENIOS', el: viewPlaceholder },
        perfil: { title: 'MI PERFIL', el: viewPlaceholder }
    };

    const isMobileViewport = () => window.matchMedia('(max-width: 820px)').matches;

    function getLocalDateISO() {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const day = String(now.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
    }

    function showToast(message) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.textContent = message;
        toastRegion.appendChild(toast);
        setTimeout(() => toast.remove(), 3200);
    }

    function closeAllPopovers() {
        notificationsPanel.hidden = true;
        btnNotifications.setAttribute('aria-expanded', 'false');
        userDropdown.hidden = true;
        btnUserMenu.setAttribute('aria-expanded', 'false');
    }

    function toggleSidebar() {
        if (isMobileViewport()) {
            const isOpen = appShell.classList.toggle('is-mobile-open');
            sidebarToggle.setAttribute('aria-expanded', String(isOpen));
            return;
        }
        const collapsed = appShell.classList.toggle('is-sidebar-collapsed');
        sidebarToggle.setAttribute('aria-expanded', String(!collapsed));
    }

    function activateSection(sectionId, updateHash = true) {
        const targetSection = SECTIONS[sectionId] ? sectionId : 'dashboard';
        const config = SECTIONS[targetSection];

        navItems.forEach((item) => {
            item.classList.toggle('is-active', item.dataset.section === targetSection);
        });

        topbarTitle.textContent = config.title;

        viewDashboard.hidden = targetSection !== 'dashboard';
        viewAlumnos.hidden = targetSection !== 'alumnos';
        viewGrupos.hidden = targetSection !== 'grupos';
        viewAsistencias.hidden = targetSection !== 'asistencias';
        viewSeguimiento.hidden = targetSection !== 'seguimiento';
        viewPlaceholder.hidden = config.el !== viewPlaceholder;

        if (config.el === viewPlaceholder) {
            placeholderTitle.textContent = config.title;
            placeholderDescription.textContent =
                'Esta sección del Panel Maestro se habilitará en el siguiente paso del desarrollo.';
        }

        if (updateHash && window.location.hash !== `#${targetSection}`) {
            window.history.replaceState(null, '', `#${targetSection}`);
        }

        if (isMobileViewport()) {
            appShell.classList.remove('is-mobile-open');
            sidebarToggle.setAttribute('aria-expanded', 'false');
        }
    }

    function openModal({ title, html, confirmLabel = 'Confirmar', showConfirm = true, onConfirm = null }) {
        quickModalTitle.textContent = title;
        quickModalBody.innerHTML = html;
        quickModalConfirm.textContent = confirmLabel;
        quickModalConfirm.hidden = !showConfirm;
        activeModalHandler = onConfirm;
        quickModal.hidden = false;
    }

    function closeModal() {
        quickModal.hidden = true;
        activeModalHandler = null;
    }

    window.PanelMaestro = {
        activateSection,
        openModal,
        closeModal,
        showToast,
        getLocalDateISO
    };

    /* ----------------------------------------------------------------------
       Navegación y eventos del shell
       ---------------------------------------------------------------------- */
    sidebarToggle.addEventListener('click', toggleSidebar);
    sidebarBackdrop.addEventListener('click', () => {
        appShell.classList.remove('is-mobile-open');
        sidebarToggle.setAttribute('aria-expanded', 'false');
    });

    navItems.forEach((item) => {
        item.addEventListener('click', () => {
            activateSection(item.dataset.section);
        });
    });

    document.getElementById('btnBackToDashboard').addEventListener('click', () => {
        activateSection('dashboard');
    });

    document.getElementById('btnGoHome').addEventListener('click', () => {
        activateSection('dashboard');
        showToast('Vista principal del maestro activa.');
    });

    document.getElementById('btnLogout').addEventListener('click', () => {
        openModal({
            title: 'CERRAR SESIÓN',
            html: '<p>¿Deseas cerrar la sesión actual de <strong>Carlos Mendoza</strong>?</p>',
            confirmLabel: 'Cerrar sesión',
            onConfirm: () => showToast('Sesión finalizada (modo demostración).')
        });
    });

    btnNotifications.addEventListener('click', (event) => {
        event.stopPropagation();
        const shouldOpen = notificationsPanel.hidden;
        closeAllPopovers();
        notificationsPanel.hidden = !shouldOpen;
        btnNotifications.setAttribute('aria-expanded', String(shouldOpen));
    });

    btnMarkRead.addEventListener('click', () => {
        notificationCount.hidden = true;
        btnNotifications.setAttribute('aria-label', 'Notificaciones (sin pendientes)');
        closeAllPopovers();
        showToast('Notificaciones marcadas como leídas.');
    });

    btnUserMenu.addEventListener('click', (event) => {
        event.stopPropagation();
        const shouldOpen = userDropdown.hidden;
        closeAllPopovers();
        userDropdown.hidden = !shouldOpen;
        btnUserMenu.setAttribute('aria-expanded', String(shouldOpen));
    });

    userDropdown.querySelectorAll('[data-jump]').forEach((btn) => {
        btn.addEventListener('click', () => {
            closeAllPopovers();
            activateSection(btn.dataset.jump);
        });
    });

    document.addEventListener('click', (event) => {
        if (!event.target.closest('.popover-anchor')) {
            closeAllPopovers();
        }
    });

    /* ----------------------------------------------------------------------
       Acciones del Dashboard Técnico
       ---------------------------------------------------------------------- */
    document.getElementById('btnRegisterAttendance').addEventListener('click', () => {
        openModal({
            title: 'REGISTRAR ASISTENCIA',
            html: `
                <div class="modal-field">
                    <label for="attendanceGroup">Grupo de entrenamiento</label>
                    <select id="attendanceGroup">
                        <option>MMA Élite Competidores (18 deportistas)</option>
                        <option>Juvenil Formativo (22 deportistas)</option>
                        <option>Grappling &amp; Lucha (14 deportistas)</option>
                        <option>Convenio UPTC Tunja (10 deportistas)</option>
                    </select>
                </div>
                <div class="modal-field">
                    <label for="attendanceDate">Fecha de sesión</label>
                    <input id="attendanceDate" type="date" value="${getLocalDateISO()}">
                </div>
            `,
            confirmLabel: 'Abrir lista',
            onConfirm: () => {
                const group = document.getElementById('attendanceGroup').value;
                showToast(`Lista iniciada para ${group.split(' (')[0]}.`);
            }
        });
    });

    document.getElementById('btnRequestEval').addEventListener('click', () => {
        openModal({
            title: 'SOLICITAR EVALUACIÓN',
            html: `
                <div class="modal-field">
                    <label for="evalStudent">Deportista postulado</label>
                    <select id="evalStudent">
                        <option>Mateo Bohórquez — Nivel III · Azul</option>
                        <option>Laura Sofía Salamanca — Nivel II · Verde</option>
                    </select>
                </div>
                <div class="modal-field">
                    <label for="evalNotes">Observación técnica</label>
                    <textarea id="evalNotes" rows="3" placeholder="Ej. Cumple asistencia mínima y dominio técnico para ascenso..."></textarea>
                </div>
            `,
            confirmLabel: 'Enviar solicitud',
            onConfirm: () => {
                const student = document.getElementById('evalStudent').value.split(' — ')[0];
                showToast(`Solicitud de evaluación registrada para ${student}.`);
            }
        });
    });

    document.querySelectorAll('[data-attendance-group]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const groupName = btn.dataset.attendanceGroup;
            openModal({
                title: `TOMAR LISTA — ${groupName.toUpperCase()}`,
                html: `<p>Sesión activa para el grupo <strong>${groupName}</strong>. Selecciona confirmar para marcar asistencia inicial de la jornada.</p>`,
                confirmLabel: 'Registrar jornada',
                onConfirm: () => showToast(`Asistencia abierta para ${groupName}.`)
            });
        });
    });

    document.getElementById('btnViewSchedules').addEventListener('click', () => {
        activateSection('grupos');
    });

    document.getElementById('btnViewRoster').addEventListener('click', () => {
        activateSection('alumnos');
    });

    document.querySelectorAll('.observation-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const studentName = btn.dataset.student;
            openModal({
                title: `OBSERVACIÓN — ${studentName.toUpperCase()}`,
                html: `
                    <div class="modal-field">
                        <label for="obsText">Nota de seguimiento deportivo</label>
                        <textarea id="obsText" rows="3" placeholder="Registrar avance técnico, físico o táctico..."></textarea>
                    </div>
                `,
                confirmLabel: 'Guardar nota',
                onConfirm: () => showToast(`Observación guardada para ${studentName}.`)
            });
        });
    });

    quickModalClose.addEventListener('click', closeModal);
    quickModalCancel.addEventListener('click', closeModal);
    quickModalConfirm.addEventListener('click', () => {
        if (typeof activeModalHandler === 'function') activeModalHandler();
        closeModal();
    });

    quickModal.addEventListener('click', (event) => {
        if (event.target === quickModal) closeModal();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            closeAllPopovers();
            if (!quickModal.hidden) closeModal();
        }
    });

    window.addEventListener('hashchange', () => {
        const hashSection = window.location.hash.replace('#', '') || 'dashboard';
        activateSection(hashSection, false);
    });

    const initialSection = window.location.hash.replace('#', '') || 'dashboard';
    activateSection(initialSection, false);
})();
