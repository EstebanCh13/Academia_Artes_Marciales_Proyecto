/* ==========================================================================
   MÓDULO MIS GRUPOS — PANEL MAESTRO
   ========================================================================== */
(() => {
    const app = window.PanelMaestro;
    if (!app) return;

    const btnRegisterGrupos = document.getElementById('btnRegisterAttendanceGrupos');

    function openGroupAttendanceModal(groupLabel) {
        app.openModal({
            title: `LISTA DE ASISTENCIA — ${groupLabel.toUpperCase()}`,
            html: `
                <p>Registra la asistencia de la sesión para <strong>${groupLabel}</strong>.</p>
                <div class="modal-field">
                    <label for="groupAttendanceDate">Fecha de sesión</label>
                    <input id="groupAttendanceDate" type="date" value="${app.getLocalDateISO()}">
                </div>
                <div class="modal-field">
                    <label for="groupSessionNotes">Observación de la clase</label>
                    <textarea id="groupSessionNotes" rows="3" placeholder="Ej. Trabajo técnico de derribos y sparring controlado..."></textarea>
                </div>
            `,
            confirmLabel: 'Guardar lista',
            onConfirm: () => {
                app.showToast(`Lista registrada para ${groupLabel}.`);
            }
        });
    }

    if (btnRegisterGrupos) {
        btnRegisterGrupos.addEventListener('click', () => {
            app.openModal({
                title: 'REGISTRAR ASISTENCIA',
                html: `
                    <div class="modal-field">
                        <label for="gruposModalSelect">Grupo de entrenamiento</label>
                        <select id="gruposModalSelect">
                            <option>MMA Élite (Sede Tunja Centro)</option>
                            <option>Grappling &amp; BJJ Base (Sede Duitama)</option>
                            <option>Juvenil UPTC Convenio (Convenio UPTC)</option>
                        </select>
                    </div>
                    <div class="modal-field">
                        <label for="gruposModalDate">Fecha de sesión</label>
                        <input id="gruposModalDate" type="date" value="${app.getLocalDateISO()}">
                    </div>
                `,
                confirmLabel: 'Abrir lista',
                onConfirm: () => {
                    const selected = document.getElementById('gruposModalSelect').value.split(' (')[0];
                    app.showToast(`Asistencia iniciada para ${selected}.`);
                }
            });
        });
    }

    document.querySelectorAll('[data-view-group-students]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const targetGroup = btn.dataset.viewGroupStudents;
            app.activateSection('alumnos');
            if (typeof app.filterAlumnosByGroup === 'function') {
                app.filterAlumnosByGroup(targetGroup);
            }
        });
    });

    document.querySelectorAll('[data-group-list]').forEach((btn) => {
        btn.addEventListener('click', () => {
            openGroupAttendanceModal(btn.dataset.groupList);
        });
    });
})();
