/* ==========================================================================
   MÓDULO ASISTENCIAS — PANEL MAESTRO
   ========================================================================== */
(() => {
    const app = window.PanelMaestro;
    if (!app) return;

    const groupSelect = document.getElementById('attendanceSectionGroup');
    const dateInput = document.getElementById('attendanceSectionDate');
    const presenceCountEl = document.getElementById('attendancePresenceCount');
    const tableBody = document.getElementById('attendanceTableBody');
    const btnSaveAttendance = document.getElementById('btnSaveAttendance');

    const GROUPS_ROSTER = {
        'MMA Élite Competidores (Tunja)': {
            totalQuota: 16,
            basePresentOffset: 11,
            students: [
                { id: 'mv', name: 'Mateo Vargas', level: 'Nivel III Azul', monthly: '96%', present: true },
                { id: 'sr', name: 'Sofía Rojas', level: 'Nivel II Verde', monthly: '92%', present: true },
                { id: 'ac', name: 'Andrés Felipe Cruz', level: 'Nivel II Verde', monthly: '78%', present: false },
                { id: 'lg', name: 'Laura Gómez', level: 'Nivel III Azul', monthly: '95%', present: true }
            ]
        },
        'Grappling & BJJ Base (Duitama)': {
            totalQuota: 12,
            basePresentOffset: 9,
            students: [
                { id: 'dp', name: 'Daniela Pardo', level: 'Nivel II Verde', monthly: '88%', present: true },
                { id: 'cr', name: 'Camilo Ramírez', level: 'Nivel I Blanco', monthly: '85%', present: true },
                { id: 'sv', name: 'Santiago Vargas', level: 'Nivel II Verde', monthly: '74%', present: false }
            ]
        },
        'Juvenil UPTC Convenio (UPTC)': {
            totalQuota: 10,
            basePresentOffset: 7,
            students: [
                { id: 'jc', name: 'Juan Camilo Ortiz', level: 'Nivel I Blanco', monthly: '84%', present: true },
                { id: 'vp', name: 'Valentina Pérez', level: 'Nivel I Blanco', monthly: '91%', present: true },
                { id: 'mr', name: 'Miguel Ángel Ruiz', level: 'Nivel II Verde', monthly: '89%', present: false }
            ]
        }
    };

    const savedSessions = {};

    function getSessionKey() {
        return `${groupSelect.value}__${dateInput.value || 'sin-fecha'}`;
    }

    function getCurrentStudents() {
        const key = getSessionKey();
        if (!savedSessions[key]) {
            const template = GROUPS_ROSTER[groupSelect.value] || GROUPS_ROSTER['MMA Élite Competidores (Tunja)'];
            savedSessions[key] = template.students.map((s) => ({ ...s }));
        }
        return savedSessions[key];
    }

    function updatePresenceCounter(students) {
        const groupData = GROUPS_ROSTER[groupSelect.value] || GROUPS_ROSTER['MMA Élite Competidores (Tunja)'];
        const checkedInView = students.filter((s) => s.present).length;
        const presentTotal = Math.min(groupData.totalQuota, groupData.basePresentOffset + checkedInView);
        presenceCountEl.textContent = `${presentTotal} / ${groupData.totalQuota}`;
    }

    function renderAttendanceTable() {
        const students = getCurrentStudents();
        tableBody.innerHTML = students
            .map((student) => {
                const badgeClass = student.present ? 'badge--success' : 'badge--error';
                const statusLabel = student.present ? 'Presente' : 'Ausente';
                const checkedAttr = student.present ? 'checked' : '';

                return `
                    <tr data-student-id="${student.id}">
                        <td class="athlete-name">${student.name}</td>
                        <td>${student.level}</td>
                        <td class="cell-mono">${student.monthly}</td>
                        <td>
                            <span class="badge ${badgeClass}">${statusLabel}</span>
                        </td>
                        <td class="col-mark">
                            <label class="attendance-check" aria-label="Marcar asistencia de ${student.name}">
                                <input type="checkbox" class="attendance-checkbox-input" data-toggle-id="${student.id}" ${checkedAttr}>
                                <span class="attendance-checkbox-box" aria-hidden="true">
                                    <i class="bi bi-check-lg"></i>
                                </span>
                            </label>
                        </td>
                    </tr>
                `;
            })
            .join('');

        updatePresenceCounter(students);
    }

    tableBody.addEventListener('change', (event) => {
        const checkbox = event.target.closest('.attendance-checkbox-input');
        if (!checkbox) return;

        const studentId = checkbox.dataset.toggleId;
        const students = getCurrentStudents();
        const target = students.find((s) => s.id === studentId);
        if (!target) return;

        target.present = checkbox.checked;

        const row = checkbox.closest('tr');
        const badge = row.querySelector('.badge');
        badge.className = `badge ${target.present ? 'badge--success' : 'badge--error'}`;
        badge.textContent = target.present ? 'Presente' : 'Ausente';

        updatePresenceCounter(students);
    });

    groupSelect.addEventListener('change', renderAttendanceTable);
    dateInput.addEventListener('change', renderAttendanceTable);

    btnSaveAttendance.addEventListener('click', () => {
        const groupLabel = groupSelect.value.split(' (')[0];
        const summary = presenceCountEl.textContent;
        app.showToast(`Asistencia guardada: ${groupLabel} (${summary} presentes).`);
    });

    renderAttendanceTable();
})();
