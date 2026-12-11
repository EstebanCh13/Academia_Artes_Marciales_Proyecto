/* ==========================================================================
   MÓDULO SEGUIMIENTO DEPORTIVO — PANEL MAESTRO
   ========================================================================== */
(() => {
    const app = window.PanelMaestro;
    if (!app) return;

    const featuredCard = document.getElementById('featuredAthleteCard');
    const historyBody = document.getElementById('evalHistoryTableBody');
    const btnNewEvaluation = document.getElementById('btnNewEvaluation');

    const ATHLETES_DATA = [
        {
            id: 'mateo-vargas',
            name: 'Mateo Vargas',
            initials: 'MV',
            avatar: 'assets/img/mateo-vargas.svg',
            meta: 'MMA Élite Competidores · Nivel III Azul · Peso Pluma (65.8 kg)',
            badge: 'Apto para Nivel IV',
            badgeTone: 'badge--success',
            date: '24 Nov 2026',
            summaryNote: 'Listo para evaluación de Nivel IV Café',
            metrics: [
                { key: 'striking', label: 'Striking', score: 88, note: 'Buen jab y defensa de pateo bajo.' },
                { key: 'grappling', label: 'Grappling / BJJ', score: 92, note: 'Transiciones limpias desde media guardia.' },
                { key: 'lucha', label: 'Lucha / Derribos', score: 84, note: 'Reforzar sprawl ante entradas dobles.' },
                { key: 'cardio', label: 'Cardio y Potencia', score: 90, note: 'Excelente recuperación entre asaltos.' }
            ]
        },
        {
            id: 'sofia-rojas',
            name: 'Sofía Rojas',
            initials: 'SR',
            avatar: null,
            meta: 'MMA Élite Competidores · Nivel II Verde · Peso Mosca (56.7 kg)',
            badge: 'Apto para Nivel III',
            badgeTone: 'badge--success',
            date: '22 Nov 2026',
            summaryNote: 'Excelente ritmo en sparring de 3 asaltos',
            metrics: [
                { key: 'striking', label: 'Striking', score: 86, note: 'Combinaciones rápidas de boxeo y low kick.' },
                { key: 'grappling', label: 'Grappling / BJJ', score: 84, note: 'Buen control lateral y defensa de estrangulación.' },
                { key: 'lucha', label: 'Lucha / Derribos', score: 81, note: 'Mejorar encadenamiento de derribo a una pierna.' },
                { key: 'cardio', label: 'Cardio y Potencia', score: 89, note: 'Sostiene presión constante en los 3 asaltos.' }
            ]
        },
        {
            id: 'daniela-pardo',
            name: 'Daniela Pardo',
            initials: 'DP',
            avatar: null,
            meta: 'Grappling & BJJ Base · Nivel II Verde · Peso Gallo (61.2 kg)',
            badge: 'En seguimiento',
            badgeTone: 'badge--warning',
            date: '19 Nov 2026',
            summaryNote: 'Trabajar defensa de triángulo desde guardia',
            metrics: [
                { key: 'striking', label: 'Striking', score: 78, note: 'Mantener guardia alta en intercambios cortos.' },
                { key: 'grappling', label: 'Grappling / BJJ', score: 86, note: 'Buena retención de guardia y raspados.' },
                { key: 'lucha', label: 'Lucha / Derribos', score: 79, note: 'Trabajar postura al romper agarres de clinch.' },
                { key: 'cardio', label: 'Cardio y Potencia', score: 81, note: 'Progreso estable en intervalos de potencia.' }
            ]
        }
    ];

    let selectedId = ATHLETES_DATA[0].id;

    function calcAverage(metrics) {
        const total = metrics.reduce((acc, item) => acc + Number(item.score || 0), 0);
        return (total / metrics.length).toFixed(1);
    }

    function formatDisplayDate(isoDate) {
        if (!isoDate) return 'Hoy';
        const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
        const parts = isoDate.split('-');
        if (parts.length !== 3) return isoDate;
        const [year, month, day] = parts;
        return `${Number(day)} ${months[Number(month) - 1] || month} ${year}`;
    }

    function renderFeaturedAthlete() {
        const athlete = ATHLETES_DATA.find((a) => a.id === selectedId) || ATHLETES_DATA[0];
        const avatarMarkup = athlete.avatar
            ? `<img src="${athlete.avatar}" alt="${athlete.name}" class="athlete-eval-avatar">`
            : `<span class="athlete-eval-initials" aria-hidden="true">${athlete.initials}</span>`;

        const metricsMarkup = athlete.metrics
            .map(
                (m) => `
                <article class="metric-card">
                    <div class="metric-head">
                        <span class="metric-name">${m.label}</span>
                        <span class="metric-percent">${m.score}%</span>
                    </div>
                    <div class="metric-bar-track" role="progressbar" aria-valuenow="${m.score}" aria-valuemin="0" aria-valuemax="100" aria-label="${m.label}">
                        <div class="metric-bar-fill" style="width: ${m.score}%;"></div>
                    </div>
                    <p class="metric-note">${m.note}</p>
                </article>
            `
            )
            .join('');

        featuredCard.innerHTML = `
            <div class="athlete-eval-header">
                <div class="athlete-eval-profile">
                    ${avatarMarkup}
                    <div>
                        <h3 class="athlete-eval-name">${athlete.name.toUpperCase()}</h3>
                        <p class="athlete-eval-meta">${athlete.meta}</p>
                    </div>
                </div>
                <span class="badge ${athlete.badgeTone}">${athlete.badge}</span>
            </div>
            <div class="metrics-grid">${metricsMarkup}</div>
        `;
    }

    function renderHistoryTable() {
        historyBody.innerHTML = ATHLETES_DATA.map((athlete) => {
            const avg = calcAverage(athlete.metrics);
            const selectedClass = athlete.id === selectedId ? 'is-selected' : '';
            return `
                <tr class="${selectedClass}" data-athlete-id="${athlete.id}">
                    <td class="athlete-cell-name">${athlete.name}</td>
                    <td class="cell-mono">${athlete.date}</td>
                    <td class="cell-mono">${avg} / 100</td>
                    <td>${athlete.summaryNote}</td>
                    <td class="col-action">
                        <button type="button" class="action-link" data-update-eval="${athlete.id}">Actualizar</button>
                    </td>
                </tr>
            `;
        }).join('');
    }

    function openEvaluationModal(athleteId = null) {
        const current = ATHLETES_DATA.find((a) => a.id === athleteId) || ATHLETES_DATA[0];
        const isUpdate = Boolean(athleteId);

        const optionsHtml = ATHLETES_DATA.map(
            (a) => `<option value="${a.id}" ${a.id === current.id ? 'selected' : ''}>${a.name}</option>`
        ).join('');

        app.openModal({
            title: isUpdate ? `ACTUALIZAR — ${current.name.toUpperCase()}` : 'NUEVA EVALUACIÓN TÉCNICA',
            html: `
                <div class="modal-field">
                    <label for="evalSelectAthlete">Deportista</label>
                    <select id="evalSelectAthlete" ${isUpdate ? 'disabled' : ''}>${optionsHtml}</select>
                </div>
                <div class="eval-modal-grid">
                    <div class="modal-field">
                        <label for="scoreStriking">Striking (%)</label>
                        <input id="scoreStriking" type="number" min="0" max="100" value="${current.metrics[0].score}">
                    </div>
                    <div class="modal-field">
                        <label for="scoreGrappling">Grappling / BJJ (%)</label>
                        <input id="scoreGrappling" type="number" min="0" max="100" value="${current.metrics[1].score}">
                    </div>
                    <div class="modal-field">
                        <label for="scoreLucha">Lucha / Derribos (%)</label>
                        <input id="scoreLucha" type="number" min="0" max="100" value="${current.metrics[2].score}">
                    </div>
                    <div class="modal-field">
                        <label for="scoreCardio">Cardio y Potencia (%)</label>
                        <input id="scoreCardio" type="number" min="0" max="100" value="${current.metrics[3].score}">
                    </div>
                </div>
                <div class="modal-field">
                    <label for="evalSummaryNote">Observación técnica</label>
                    <textarea id="evalSummaryNote" rows="2">${current.summaryNote}</textarea>
                </div>
            `,
            confirmLabel: isUpdate ? 'Guardar cambios' : 'Registrar evaluación',
            onConfirm: () => {
                const chosenId = document.getElementById('evalSelectAthlete').value;
                const target = ATHLETES_DATA.find((a) => a.id === chosenId) || current;

                const clamp = (val) => Math.max(0, Math.min(100, Math.round(Number(val) || 0)));
                target.metrics[0].score = clamp(document.getElementById('scoreStriking').value);
                target.metrics[1].score = clamp(document.getElementById('scoreGrappling').value);
                target.metrics[2].score = clamp(document.getElementById('scoreLucha').value);
                target.metrics[3].score = clamp(document.getElementById('scoreCardio').value);

                const noteVal = document.getElementById('evalSummaryNote').value.trim();
                if (noteVal) target.summaryNote = noteVal;
                target.date = formatDisplayDate(app.getLocalDateISO());

                const avg = Number(calcAverage(target.metrics));
                target.badge = avg >= 85 ? 'Apto para ascenso' : 'En seguimiento';
                target.badgeTone = avg >= 85 ? 'badge--success' : 'badge--warning';

                selectedId = target.id;
                renderFeaturedAthlete();
                renderHistoryTable();
                app.showToast(`Evaluación actualizada para ${target.name} (${avg.toFixed(1)} / 100).`);
            }
        });
    }

    historyBody.addEventListener('click', (event) => {
        const updateBtn = event.target.closest('[data-update-eval]');
        if (updateBtn) {
            event.stopPropagation();
            openEvaluationModal(updateBtn.dataset.updateEval);
            return;
        }

        const row = event.target.closest('tr[data-athlete-id]');
        if (!row) return;
        selectedId = row.dataset.athleteId;
        renderFeaturedAthlete();
        renderHistoryTable();
    });

    btnNewEvaluation.addEventListener('click', () => {
        openEvaluationModal(null);
    });

    renderFeaturedAthlete();
    renderHistoryTable();
})();
