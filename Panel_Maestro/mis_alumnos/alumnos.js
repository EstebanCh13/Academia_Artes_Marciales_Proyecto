/* ==========================================================================
   MÓDULO MIS ALUMNOS — PANEL MAESTRO
   ========================================================================== */
(() => {
    const app = window.PanelMaestro;
    if (!app) return;

    const searchInput = document.getElementById('searchInput');
    const groupFilter = document.getElementById('groupFilter');
    const levelFilter = document.getElementById('levelFilter');
    const tableRows = Array.from(document.querySelectorAll('#studentsTableBody tr'));
    const emptyState = document.getElementById('emptyState');
    const btnResetFilters = document.getElementById('btnResetFilters');
    const btnTakeAttendance = document.getElementById('btnTakeAttendance');

    function applyFilters() {
        const query = searchInput.value.trim().toLowerCase();
        const group = groupFilter.value;
        const level = levelFilter.value;

        let visibleCount = 0;

        tableRows.forEach((row) => {
            const name = row.dataset.name.toLowerCase();
            const doc = row.dataset.doc.toLowerCase();
            const meta = (row.querySelector('.student-meta')?.textContent || '').toLowerCase();
            const rowGroup = row.dataset.group;
            const rowLevel = row.dataset.level;

            const matchesQuery = !query || name.includes(query) || doc.includes(query) || meta.includes(query);
            const matchesGroup = !group || rowGroup === group;
            const matchesLevel = !level || rowLevel === level;

            const isVisible = matchesQuery && matchesGroup && matchesLevel;
            row.hidden = !isVisible;
            if (isVisible) visibleCount += 1;
        });

        emptyState.hidden = visibleCount > 0;
    }

    searchInput.addEventListener('input', applyFilters);
    groupFilter.addEventListener('change', applyFilters);
    levelFilter.addEventListener('change', applyFilters);

    btnResetFilters.addEventListener('click', () => {
        searchInput.value = '';
        groupFilter.value = '';
        levelFilter.value = '';
        applyFilters();
    });

    app.filterAlumnosByGroup = (groupName) => {
        searchInput.value = '';
        levelFilter.value = '';
        groupFilter.value = groupName || '';
        applyFilters();
    };

    btnTakeAttendance.addEventListener('click', () => {
        app.openModal({
            title: 'TOMAR ASISTENCIA',
            html: `
                <div class="modal-field">
                    <label for="attendanceGroupSelect">Grupo a registrar</label>
                    <select id="attendanceGroupSelect">
                        <option>MMA Élite Competidores</option>
                        <option>Grappling &amp; BJJ Base</option>
                        <option>Juvenil UPTC Convenio</option>
                    </select>
                </div>
                <div class="modal-field">
                    <label for="attendanceDateInput">Fecha de sesión</label>
                    <input id="attendanceDateInput" type="date" value="${app.getLocalDateISO()}">
                </div>
            `,
            confirmLabel: 'Iniciar lista',
            onConfirm: () => {
                const selectedGroup = document.getElementById('attendanceGroupSelect').value;
                app.showToast(`Asistencia iniciada para ${selectedGroup}.`);
            }
        });
    });

    document.querySelectorAll('[data-evaluate]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const studentName = btn.dataset.evaluate;
            const row = btn.closest('tr');
            const currentLevel = row.dataset.level;
            const currentGroup = row.dataset.group;

            app.openModal({
                title: `EVALUAR — ${studentName.toUpperCase()}`,
                html: `
                    <p><strong>${studentName}</strong> · ${currentGroup} (${currentLevel})</p>
                    <div class="modal-field">
                        <label for="evalResult">Resultado de evaluación técnica</label>
                        <select id="evalResult">
                            <option>Apto para ascenso</option>
                            <option>En seguimiento técnico</option>
                            <option>Requiere refuerzo físico</option>
                        </select>
                    </div>
                    <div class="modal-field">
                        <label for="evalComment">Observaciones del maestro</label>
                        <textarea id="evalComment" rows="3" placeholder="Registrar desempeño en sparring, técnica y disciplina..."></textarea>
                    </div>
                `,
                confirmLabel: 'Guardar evaluación',
                onConfirm: () => {
                    const result = document.getElementById('evalResult').value;
                    app.showToast(`Evaluación de ${studentName}: ${result}.`);
                }
            });
        });
    });
})();
