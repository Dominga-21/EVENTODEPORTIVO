document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    initInscripciones();
    initTrello();
    initGantt();
    initMaleconMap();
    initExcel();
    initPhoneSimulator();
    updateGlobalKPIs();
});

// ==========================================
// 1. NAVEGACIÓN POR PESTAÑAS (TABS)
// ==========================================
function initNavigation() {
    const navButtons = document.querySelectorAll(".nav-item button");
    const tabContents = document.querySelectorAll(".tab-content");

    navButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const tabId = btn.getAttribute("data-tab");
            
            // Update nav buttons active state
            document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
            btn.parentElement.classList.add("active");
            
            // Switch tab content
            tabContents.forEach(content => {
                content.classList.remove("active");
                if (content.id === `${tabId}-tab`) {
                    content.classList.add("active");
                }
            });
            
            // If map is clicked, resize or trigger canvas rendering if needed
            if (tabId === "mapa") {
                // Trigger map rendering
            }
        });
    });

    // Check if URL has a hash matching a tab on page load
    const currentHash = window.location.hash.substring(1);
    if (currentHash) {
        const targetBtn = document.querySelector(`.nav-item button[data-tab="${currentHash}"]`);
        if (targetBtn) {
            targetBtn.click();
        }
    }

    // Support hashchange event dynamically
    window.addEventListener("hashchange", () => {
        const hash = window.location.hash.substring(1);
        if (hash) {
            const targetBtn = document.querySelector(`.nav-item button[data-tab="${hash}"]`);
            if (targetBtn) {
                targetBtn.click();
            }
        }
    });
}

// ==========================================
// 2. SIMULADOR DE INSCRIPCIONES
// ==========================================
let inscritos = [
    { id: 1, nombre: "Dominga Rodríguez", univ: "UNEV", matricula: "2024-3201", cedula: "001-1829302-3", edad: 21, cat: "Estudiante", tiempo: "45:22" },
    { id: 2, nombre: "Leandro Fulcar", univ: "UNEV", matricula: "2023-1182", cedula: "002-1928374-1", edad: 22, cat: "Estudiante", tiempo: "41:15" },
    { id: 3, nombre: "Carlos Gómez", univ: "UASD", matricula: "10049283", cedula: "001-0982348-9", edad: 24, cat: "General", tiempo: "38:40" },
    { id: 4, nombre: "Ana Martínez", univ: "INTEC", matricula: "18-0928", cedula: "001-1726354-2", edad: 20, cat: "Estudiante", tiempo: "49:05" },
    { id: 5, nombre: "Marcos Peralta", univ: "UNPHU", matricula: "21-1200", cedula: "031-1827364-5", edad: 23, cat: "Estudiante", tiempo: "43:55" },
    { id: 6, nombre: "Sofía Santana", univ: "UNEV", matricula: "2024-2209", cedula: "002-0918273-6", edad: 19, cat: "Estudiante", tiempo: "52:10" },
    { id: 7, nombre: "José Almonte", univ: "APEC", matricula: "2022-0092", cedula: "001-1526372-8", edad: 25, cat: "General", tiempo: "37:12" },
    { id: 8, nombre: "Laura Pérez", univ: "PUCMM", matricula: "10129381", cedula: "002-1827364-9", edad: 21, cat: "Estudiante", tiempo: "46:18" }
];

function initInscripciones() {
    const form = document.getElementById("form-registro");
    const tableBody = document.getElementById("tabla-inscritos");
    const searchInput = document.getElementById("buscar-inscrito");
    const filterUniv = document.getElementById("filtrar-universidad");

    // Render initial list
    renderInscritos();

    // Form submit
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const nombre = document.getElementById("reg-nombre").value;
        const univ = document.getElementById("reg-univ").value;
        const matricula = document.getElementById("reg-matricula").value || "N/A";
        const cedula = document.getElementById("reg-cedula").value;
        const edad = parseInt(document.getElementById("reg-edad").value);
        const cat = document.getElementById("reg-cat").value;

        const nuevo = {
            id: inscritos.length + 1,
            nombre,
            univ,
            matricula,
            cedula,
            edad,
            cat,
            tiempo: "--:--"
        };

        inscritos.push(nuevo);
        form.reset();
        renderInscritos();
        updateGlobalKPIs();
        showNotification("Inscripción Realizada", `Se ha inscrito a ${nombre} correctamente.`);
    });

    // Search and filter
    searchInput.addEventListener("input", renderInscritos);
    filterUniv.addEventListener("change", renderInscritos);

    function renderInscritos() {
        const query = searchInput.value.toLowerCase();
        const selectedUniv = filterUniv.value;

        tableBody.innerHTML = "";

        const filtrados = inscritos.filter(i => {
            const matchQuery = i.nombre.toLowerCase().includes(query) || i.cedula.includes(query) || i.matricula.toLowerCase().includes(query);
            const matchUniv = selectedUniv === "TODAS" || i.univ === selectedUniv;
            return matchQuery && matchUniv;
        });

        if (filtrados.length === 0) {
            tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; color: var(--text-secondary);">No se encontraron inscritos</td></tr>`;
            return;
        }

        filtrados.forEach(i => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td><strong>${i.id}</strong></td>
                <td>${i.nombre}</td>
                <td><span class="badge" style="background-color: var(--unev-blue-light); padding: 4px 8px; border-radius: 4px; font-size:12px;">${i.univ}</span></td>
                <td>${i.matricula}</td>
                <td>${i.cedula}</td>
                <td>${i.edad} años</td>
                <td>${i.cat}</td>
            `;
            tableBody.appendChild(tr);
        });

        // Update charts or stats
        updateInscripcionesCharts();
    }
}

function updateInscripcionesCharts() {
    const listado = document.getElementById("distribucion-univ");
    if (!listado) return;

    // Calculate university distribution
    const counts = {};
    inscritos.forEach(i => {
        counts[i.univ] = (counts[i.univ] || 0) + 1;
    });

    listado.innerHTML = "";
    Object.keys(counts).forEach(univ => {
        const pct = Math.round((counts[univ] / inscritos.length) * 100);
        const item = document.createElement("div");
        item.style.marginBottom = "12px";
        item.innerHTML = `
            <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:4px;">
                <span>${univ}</span>
                <span><strong>${counts[univ]}</strong> (${pct}%)</span>
            </div>
            <div style="background:rgba(255,255,255,0.05); height:8px; border-radius:4px; overflow:hidden;">
                <div style="background: linear-gradient(90deg, var(--unev-blue-light), var(--neon-cyan)); width: ${pct}%; height:100%; border-radius:4px;"></div>
            </div>
        `;
        listado.appendChild(item);
    });
}

// ==========================================
// 3. SIMULADOR DE TRELLO (KANBAN)
// ==========================================
let trelloCards = [
    { id: "c1", title: "Configurar Chips RFID", desc: "Configurar las bases de datos de chips pasivos con los inscritos.", col: "todo", tag: "tech", user: "LF" },
    { id: "c2", title: "Permisos del Ayuntamiento", desc: "Permisos de cierre de vías del Malecón con DIGESETT y Alcaldía.", col: "in-progress", tag: "logistics", user: "DR" },
    { id: "c3", title: "Contratación de Ambulancias", desc: "Coordinar 2 ambulancias de soporte vital avanzado en meta.", col: "review", tag: "security", user: "DR" },
    { id: "c4", title: "Diseño de la App Oficial", desc: "Validar geolocalización y botón de pánico en la app UNEV Run.", col: "in-progress", tag: "tech", user: "LF" },
    { id: "c5", title: "Compra de Medallas QR", desc: "Importación de 1,200 medallas con códigos QR personalizados.", col: "done", tag: "logistics", user: "DR" },
    { id: "c6", title: "Campaña de Redes Sociales", desc: "Promoción digital en Meta e Instagram para inscripciones.", col: "done", tag: "marketing", user: "LF" },
    { id: "c7", title: "Capacitar Voluntarios", desc: "Capacitación en uso de radios UHF y puntos de hidratación.", col: "todo", tag: "logistics", user: "DR" }
];

function initTrello() {
    renderTrello();
}

function renderTrello() {
    const columns = {
        "todo": document.getElementById("trello-todo"),
        "in-progress": document.getElementById("trello-in-progress"),
        "review": document.getElementById("trello-review"),
        "done": document.getElementById("trello-done")
    };

    // Clear columns
    Object.keys(columns).forEach(col => {
        if (columns[col]) columns[col].innerHTML = "";
    });

    // Render cards
    trelloCards.forEach(c => {
        const card = document.createElement("div");
        card.className = "kanban-card";
        card.setAttribute("draggable", "true");
        card.setAttribute("data-id", c.id);
        
        let tagClass = "tag-logistics";
        if (c.tag === "tech") tagClass = "tag-tech";
        if (c.tag === "security") tagClass = "tag-security";
        if (c.tag === "marketing") tagClass = "tag-marketing";

        card.innerHTML = `
            <span class="card-tag ${tagClass}">${c.tag}</span>
            <h4 class="card-title">${c.title}</h4>
            <p class="card-desc">${c.desc}</p>
            <div class="card-footer">
                <div class="card-assignee">
                    <div class="avatar">${c.user}</div>
                    <span>Asignado</span>
                </div>
                <div class="card-actions">
                    <button class="card-btn" onclick="moveCard('${c.id}', 'left')">◀</button>
                    <button class="card-btn" onclick="moveCard('${c.id}', 'right')">▶</button>
                </div>
            </div>
        `;
        
        // Add drag & drop listeners
        card.addEventListener("dragstart", dragStart);

        if (columns[c.col]) {
            columns[c.col].appendChild(card);
        }
    });

    // Setup column drops
    Object.keys(columns).forEach(colId => {
        const col = columns[colId];
        if (col) {
            col.parentElement.addEventListener("dragover", dragOver);
            col.parentElement.addEventListener("drop", (e) => dropCard(e, colId));
        }
    });

    // Update column counters
    updateTrelloCounters();
}

function updateTrelloCounters() {
    const cols = ["todo", "in-progress", "review", "done"];
    cols.forEach(col => {
        const count = trelloCards.filter(c => c.col === col).length;
        const badge = document.getElementById(`count-${col}`);
        if (badge) badge.innerText = count;
    });
}

// Drag & drop logic
let draggedCardId = null;

function dragStart(e) {
    draggedCardId = this.getAttribute("data-id");
    e.dataTransfer.setData("text/plain", draggedCardId);
}

function dragOver(e) {
    e.preventDefault();
}

function dropCard(e, targetCol) {
    e.preventDefault();
    const cardId = e.dataTransfer.getData("text/plain") || draggedCardId;
    if (!cardId) return;

    const card = trelloCards.find(c => c.id === cardId);
    if (card) {
        card.col = targetCol;
        renderTrello();
        showNotification("Tarea Actualizada", `La tarea "${card.title}" se movió a ${targetCol.toUpperCase()}`);
    }
}

// Click buttons fallback for mobile/testing
window.moveCard = function(cardId, direction) {
    const colOrder = ["todo", "in-progress", "review", "done"];
    const card = trelloCards.find(c => c.id === cardId);
    if (!card) return;

    const curIdx = colOrder.indexOf(card.col);
    let newIdx = curIdx;

    if (direction === "left" && curIdx > 0) newIdx = curIdx - 1;
    if (direction === "right" && curIdx < colOrder.length - 1) newIdx = curIdx + 1;

    if (newIdx !== curIdx) {
        card.col = colOrder[newIdx];
        renderTrello();
        showNotification("Tarea Mover", `Se movió la tarea a ${colOrder[newIdx].toUpperCase()}`);
    }
};

// ==========================================
// 4. SIMULADOR DE MS PROJECT (GANTT CHART)
// ==========================================
let ganttTasks = [
    { id: 1, name: "Permisos y Convenios", dur: 10, start: 0, critical: true, pred: "Ninguno" },
    { id: 2, name: "Contratación de Chips RFID", dur: 5, start: 10, critical: true, pred: "1" },
    { id: 3, name: "Desarrollo App UNEV Run", dur: 12, start: 15, critical: true, pred: "2" },
    { id: 4, name: "Marketing e Inscripciones", dur: 25, start: 27, critical: true, pred: "3" },
    { id: 5, name: "Codificación de Chips RFID", dur: 6, start: 52, critical: true, pred: "4" },
    { id: 6, name: "Instalación Física (Vallas)", dur: 8, start: 10, critical: false, pred: "1" },
    { id: 7, name: "Reclutamiento de Voluntarios", dur: 7, start: 27, critical: false, pred: "4" },
    { id: 8, name: "Calibración Lectoras Meta", dur: 3, start: 58, critical: true, pred: "5, 6" },
    { id: 9, name: "Entrega de Kits a Corredores", dur: 3, start: 58, critical: true, pred: "5, 7" },
    { id: 10, name: "Día D: Carrera en Malecón", dur: 1, start: 61, critical: true, pred: "8, 9" },
    { id: 11, name: "Resultados y Reportes", dur: 2, start: 62, critical: true, pred: "10" }
];

function initGantt() {
    renderGantt();
}

function renderGantt() {
    const listContainer = document.getElementById("gantt-task-list");
    const barsContainer = document.getElementById("gantt-bars-area");
    
    if (!listContainer || !barsContainer) return;

    listContainer.innerHTML = "";
    // Clean bar rows but preserve the timeline header
    const rows = barsContainer.querySelectorAll(".gantt-bar-row");
    rows.forEach(r => r.remove());

    let maxEnd = 0;

    ganttTasks.forEach((t) => {
        // Create task list row
        const listRow = document.createElement("div");
        listRow.className = "gantt-task-row";
        listRow.innerHTML = `
            <div class="gantt-task-name"><strong>ID ${t.id}:</strong> ${t.name}</div>
            <div class="gantt-task-dur">
                <input type="number" min="1" max="40" value="${t.dur}" style="width:38px; background:rgba(0,0,0,0.3); border:1px solid var(--border-color); color:white; font-size:11px; padding:2px; text-align:center; border-radius:3px;" onchange="updateTaskDuration(${t.id}, this.value)"> d
            </div>
        `;
        listContainer.appendChild(listRow);

        // Create Gantt bar row
        const barRow = document.createElement("div");
        barRow.className = "gantt-bar-row";

        // Width logic: 1 day = 6px
        const leftPx = t.start * 6;
        const widthPx = t.dur * 6;
        const isCriticalClass = t.critical ? "critical" : "";

        barRow.innerHTML = `
            <div class="gantt-bar ${isCriticalClass}" style="margin-left: ${leftPx}px; width: ${widthPx}px;">
                <span class="gantt-bar-label">${t.dur} d (Pred: ${t.pred})</span>
            </div>
        `;
        barsContainer.appendChild(barRow);

        const endDay = t.start + t.dur;
        if (endDay > maxEnd) maxEnd = endDay;
    });

    // Update global Gantt KPI
    const durationKpi = document.getElementById("kpi-project-dur");
    if (durationKpi) durationKpi.innerText = `${maxEnd} días`;
}

window.updateTaskDuration = function(taskId, durationVal) {
    const dur = parseInt(durationVal);
    if (isNaN(dur) || dur < 1) return;

    const task = ganttTasks.find(t => t.id === taskId);
    if (!task) return;

    task.dur = dur;

    // Simple forward pass to recalculate start times of successors
    recalculateGanttTimes();
    renderGantt();
};

function recalculateGanttTimes() {
    // Basic topological sorting update
    for (let i = 0; i < ganttTasks.length; i++) {
        const t = ganttTasks[i];
        if (t.pred === "Ninguno") {
            t.start = 0;
        } else {
            // Pred lists (e.g. "8, 9")
            const preds = t.pred.split(",").map(p => parseInt(p.trim()));
            let maxPredEnd = 0;
            preds.forEach(pId => {
                const pTask = ganttTasks.find(x => x.id === pId);
                if (pTask) {
                    const pEnd = pTask.start + pTask.dur;
                    if (pEnd > maxPredEnd) maxPredEnd = pEnd;
                }
            });
            t.start = maxPredEnd;
        }
    }
}

// ==========================================
// 5. SIMULADOR DEL MAPA DEL MALECÓN (INTERACTIVO)
// ==========================================
let simInterval = null;
let isSimulating = false;
let runners = [];
let drones = [];

function initMaleconMap() {
    const playBtn = document.getElementById("btn-iniciar-mapa");
    const container = document.getElementById("map-canvas-container");

    if (!container) return;

    // Reset container with clean SVG
    container.innerHTML = `
        <svg class="map-svg" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
            <!-- Background Grid -->
            <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.03)" stroke-width="1"/>
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />

            <!-- Mar Caribe (Caribbean Sea) -->
            <rect x="0" y="320" width="800" height="80" fill="#0B1D37" opacity="0.4" />
            <path d="M 0 320 Q 200 315 400 320 T 800 320 L 800 400 L 0 400 Z" fill="#0B1D37" opacity="0.6"/>

            <!-- Malecón (Av. George Washington) Race Track -->
            <!-- We draw a smooth highway curve -->
            <path id="race-path" d="M 50 280 C 200 280, 250 250, 400 250 S 550 280, 750 280" fill="none" stroke="rgba(0, 242, 254, 0.2)" stroke-width="12" stroke-linecap="round"/>
            <path d="M 50 280 C 200 280, 250 250, 400 250 S 550 280, 750 280" fill="none" stroke="var(--neon-cyan)" stroke-width="2" stroke-dasharray="8 4" stroke-linecap="round" opacity="0.7"/>

            <!-- Puntos de Interés (Interactive Checkpoints) -->
            <!-- Start/Finish Gate -->
            <g class="map-poi" data-type="salida" onclick="showPoiInfo('salida')">
                <circle cx="50" cy="280" r="14" fill="rgba(57, 255, 20, 0.2)" stroke="var(--neon-green)" stroke-width="2" class="poi-pulse"/>
                <rect x="44" y="274" width="12" height="12" fill="var(--neon-green)" rx="2"/>
                <text x="50" y="260" fill="white" font-size="10" text-anchor="middle" font-weight="600">Salida/Meta</text>
            </g>

            <!-- RFID Checkpoint 1 (KM 3) -->
            <g class="map-poi" data-type="rfid-1" onclick="showPoiInfo('rfid-1')">
                <circle cx="260" cy="265" r="12" fill="rgba(0, 242, 254, 0.2)" stroke="var(--neon-cyan)" stroke-width="2" id="rfid-pulse-1"/>
                <polygon points="260,259 265,268 255,268" fill="var(--neon-cyan)"/>
                <text x="260" y="246" fill="white" font-size="10" text-anchor="middle" font-weight="600">RFID T1 (KM 3)</text>
            </g>

            <!-- Puesto de Hidratación & Médico 1 (KM 5 - Parque) -->
            <g class="map-poi" data-type="logistica-5k" onclick="showPoiInfo('logistica-5k')">
                <circle cx="400" cy="250" r="14" fill="rgba(255, 159, 10, 0.2)" stroke="var(--neon-orange)" stroke-width="2" class="poi-pulse"/>
                <circle cx="400" cy="250" r="6" fill="var(--neon-orange)"/>
                <text x="400" y="230" fill="white" font-size="10" text-anchor="middle" font-weight="600">Centro Médico & Hidratación (5K)</text>
            </g>

            <!-- RFID Checkpoint 2 (KM 7.5) -->
            <g class="map-poi" data-type="rfid-2" onclick="showPoiInfo('rfid-2')">
                <circle cx="580" cy="268" r="12" fill="rgba(0, 242, 254, 0.2)" stroke="var(--neon-cyan)" stroke-width="2" id="rfid-pulse-2"/>
                <polygon points="580,262 585,271 575,271" fill="var(--neon-cyan)"/>
                <text x="580" y="249" fill="white" font-size="10" text-anchor="middle" font-weight="600">RFID T2 (KM 7.5)</text>
            </g>

            <!-- Ambulancia Móvil -->
            <g class="map-poi" data-type="ambulancia" onclick="showPoiInfo('ambulancia')">
                <circle cx="480" cy="210" r="10" fill="rgba(255, 59, 48, 0.2)" stroke="var(--neon-red)" stroke-width="1.5" class="poi-pulse"/>
                <rect x="475" y="205" width="10" height="10" fill="var(--neon-red)" rx="1"/>
                <text x="480" y="193" fill="white" font-size="10" text-anchor="middle" font-weight="600">Ambulancia M1</text>
            </g>

            <!-- Drones Aéreos de Seguridad -->
            <g id="drone-group-1">
                <circle cx="150" cy="120" r="8" fill="rgba(57, 255, 20, 0.2)" stroke="var(--neon-green)" stroke-width="1.5"/>
                <path d="M 142 120 L 158 120 M 150 112 L 150 128" stroke="var(--neon-green)" stroke-width="1"/>
                <text x="150" y="105" fill="var(--text-secondary)" font-size="9" text-anchor="middle">Drone D1 (Aéreo)</text>
            </g>
            
            <g id="drone-group-2">
                <circle cx="650" cy="100" r="8" fill="rgba(57, 255, 20, 0.2)" stroke="var(--neon-green)" stroke-width="1.5"/>
                <path d="M 642 100 L 658 100 M 650 92 L 650 108" stroke="var(--neon-green)" stroke-width="1"/>
                <text x="650" y="85" fill="var(--text-secondary)" font-size="9" text-anchor="middle">Drone D2 (Aéreo)</text>
            </g>

            <!-- Runner Dots Container -->
            <g id="runners-layer"></g>
        </svg>
    `;

    // Click handler for play/pause
    playBtn.addEventListener("click", () => {
        if (isSimulating) {
            pauseSimulation();
            playBtn.innerText = "Reanudar Simulación";
            playBtn.className = "btn-primary";
        } else {
            startSimulation();
            playBtn.innerText = "Pausar Simulación";
            playBtn.className = "btn-secondary";
        }
    });

    // CSS Animation Styles injected dynamically into SVG
    const svgEl = container.querySelector("svg");
    const styleEl = document.createElementNS("http://www.w3.org/2000/svg", "style");
    styleEl.innerHTML = `
        .map-poi { cursor: pointer; }
        .map-poi:hover circle { r: 18px; transition: r 0.2s ease; }
        .poi-pulse {
            animation: pulse-effect 2s infinite;
        }
        @keyframes pulse-effect {
            0% { r: 10px; opacity: 1; }
            100% { r: 24px; opacity: 0; }
        }
        .rfid-flash {
            fill: rgba(57, 255, 20, 0.5) !important;
            stroke: var(--neon-green) !important;
            r: 20px !important;
        }
    `;
    svgEl.appendChild(styleEl);
}

function startSimulation() {
    isSimulating = true;
    const runnersLayer = document.getElementById("runners-layer");
    const path = document.getElementById("race-path");

    if (!runnersLayer || !path) return;

    // Create 12 runner dots if empty
    if (runners.length === 0) {
        const colors = [
            "#00F2FE", "#39FF14", "#FF9F0A", "#FF3B30", 
            "#FFFFFF", "#FF5E36", "#00F2FE", "#39FF14"
        ];
        
        for (let i = 0; i < 15; i++) {
            const runner = {
                id: i + 1,
                name: inscritos[i % inscritos.length].nombre,
                univ: inscritos[i % inscritos.length].univ,
                progress: Math.random() * 0.1, // starting positions
                speed: 0.003 + Math.random() * 0.005,
                color: colors[i % colors.length],
                checkedT1: false,
                checkedT2: false
            };
            runners.push(runner);
            
            // Create SVG Circle
            const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
            dot.setAttribute("id", `runner-${runner.id}`);
            dot.setAttribute("r", "5");
            dot.setAttribute("fill", runner.color);
            dot.setAttribute("stroke", "black");
            dot.setAttribute("stroke-width", "1");
            runnersLayer.appendChild(dot);
        }
    }

    const totalPathLength = path.getTotalLength();

    // Simulation loop
    simInterval = setInterval(() => {
        // 1. Move runners
        runners.forEach(r => {
            r.progress += r.speed;
            
            // Loop back when reaching the end of the track
            if (r.progress >= 1) {
                r.progress = 0;
                r.checkedT1 = false;
                r.checkedT2 = false;
            }

            const point = path.getPointAtLength(r.progress * totalPathLength);
            const dot = document.getElementById(`runner-${r.id}`);
            if (dot) {
                dot.setAttribute("cx", point.x);
                dot.setAttribute("cy", point.y);
            }

            // 2. Check RFID pass triggers (KM 3 is at x ≈ 260, KM 7.5 is at x ≈ 580)
            if (point.x >= 255 && point.x <= 265 && !r.checkedT1) {
                r.checkedT1 = true;
                flashRfid("rfid-pulse-1");
                updateRfidTelemetryLog(r.name, "T1 (KM 3)", "09:12:" + Math.floor(Math.random() * 59));
            }
            if (point.x >= 575 && point.x <= 585 && !r.checkedT2) {
                r.checkedT2 = true;
                flashRfid("rfid-pulse-2");
                updateRfidTelemetryLog(r.name, "T2 (KM 7.5)", "09:24:" + Math.floor(Math.random() * 59));
            }
        });

        // 3. Move Drones (Hover animation)
        const d1 = document.getElementById("drone-group-1");
        const d2 = document.getElementById("drone-group-2");
        const time = Date.now() * 0.003;
        
        if (d1) {
            const dx = 150 + Math.sin(time) * 15;
            const dy = 120 + Math.cos(time * 0.7) * 8;
            d1.setAttribute("transform", `translate(${dx - 150}, ${dy - 120})`);
        }
        if (d2) {
            const dx = 650 + Math.cos(time * 0.8) * 20;
            const dy = 100 + Math.sin(time) * 10;
            d2.setAttribute("transform", `translate(${dx - 650}, ${dy - 100})`);
        }

    }, 30);
}

function pauseSimulation() {
    isSimulating = false;
    clearInterval(simInterval);
}

function flashRfid(pulseId) {
    const pulse = document.getElementById(pulseId);
    if (!pulse) return;

    pulse.classList.add("rfid-flash");
    setTimeout(() => {
        pulse.classList.remove("rfid-flash");
    }, 400);
}

function updateRfidTelemetryLog(runnerName, checkpoint, timeStr) {
    const telemetryBody = document.getElementById("telemetria-rfid");
    if (!telemetryBody) return;

    const row = document.createElement("tr");
    row.innerHTML = `
        <td><span style="color: var(--neon-cyan)">●</span> ${runnerName}</td>
        <td>${checkpoint}</td>
        <td>${timeStr}</td>
        <td><span style="color:var(--neon-green)">ACTIVO</span></td>
    `;
    
    // Add to top of list
    telemetryBody.insertBefore(row, telemetryBody.firstChild);
    
    // Cap log rows at 6 items
    if (telemetryBody.children.length > 6) {
        telemetryBody.removeChild(telemetryBody.lastChild);
    }
}

// POI interactive information database
const poiDatabase = {
    "salida": {
        title: "Punto de Salida y Meta (KM 0 / 10)",
        content: "Equipado con un arco inflable de 4m, 4 alfombras electromagnéticas receptoras de RFID. Lector integrado con servidor central de tiempos UNEV y cámaras de alta velocidad (fotofinish) para desempates en milisegundos. Seguridad vial: Barreras metálicas cerrando accesos y oficiales de DIGESETT en cruces principales.",
        tag: "Cronometraje y Tránsito"
    },
    "rfid-1": {
        title: "Antena RFID T1 - Kilómetro 3 (Malecón)",
        content: "Punto de verificación de tiempos intermedio y control antifraudes. Cuenta con un receptor autónomo alimentado por batería solar, antena UHF en poste telescópico y retransmisor de datos LTE (celular) hacia la nube para actualizar el mapa de corredores de la aplicación en tiempo real.",
        tag: "Tecnología de Campo"
    },
    "logistica-5k": {
        title: "Centro Médico y Puesto de Hidratación 5K",
        content: "El punto medio neurálgico del evento. Abastecido con 3,000 botellas de agua fría. Carpa médica de primeros auxilios de la Cruz Roja Dominicana. Conectada por radios UHF canal 2. Cuenta con 2 desfibriladores (DEA) y zona de enfriamiento por aspersión térmica.",
        tag: "Logística y Salud"
    },
    "rfid-2": {
        title: "Antena RFID T2 - Kilómetro 7.5 (Malecón)",
        content: "Punto de telemetría final antes del retorno a la meta. Mide el ritmo medio de carrera de los atletas y sincroniza las marcas en el portal web público de la UNEV. Seguridad: Enlace radial directo con los paramédicos motorizados en el circuito.",
        tag: "Tecnología de Campo"
    },
    "ambulancia": {
        title: "Puesto Médico y Ambulancia M1",
        content: "Ambulancia de soporte vital avanzado (SVA) estacionada estratégicamente. Equipada con camillas, oxígeno, kit de trauma e inmovilizadores. Enlazada con el botón de pánico de la App del corredor (cuando un corredor activa la alerta SOS, la ambulancia recibe la ubicación satelital exacta).",
        tag: "Emergencias"
    }
};

window.showPoiInfo = function(poiType) {
    const card = document.getElementById("map-card");
    const title = document.getElementById("map-card-title");
    const content = document.getElementById("map-card-content");
    const tag = document.getElementById("map-card-tag");

    if (!card || !poiDatabase[poiType]) return;

    title.innerText = poiDatabase[poiType].title;
    content.innerText = poiDatabase[poiType].content;
    tag.innerText = poiDatabase[poiType].tag;

    card.classList.add("active");
};

// ==========================================
// 6. SIMULADOR DE EXCEL (FINANZAS Y FORMULAS)
// ==========================================
function initExcel() {
    const inputs = document.querySelectorAll(".excel-cell-input");
    inputs.forEach(input => {
        input.addEventListener("input", recalculateBudget);
    });
    
    // Run initial calculation
    recalculateBudget();
}

function recalculateBudget() {
    // 1. Get user inputs or fallbacks
    const inscEst = parseFloat(document.getElementById("ex-insc-est").value) || 0;
    const inscGen = parseFloat(document.getElementById("ex-insc-gen").value) || 0;
    const patMaster = parseFloat(document.getElementById("ex-pat-master").value) || 0;
    const patOro = parseFloat(document.getElementById("ex-pat-oro").value) || 0;
    
    const costRfid = parseFloat(document.getElementById("ex-cost-rfid").value) || 0;
    const costApp = parseFloat(document.getElementById("ex-cost-app").value) || 0;
    const costCamisetas = parseFloat(document.getElementById("ex-cost-camisetas").value) || 0;
    const costInfra = parseFloat(document.getElementById("ex-cost-infra").value) || 0;
    const costOtros = parseFloat(document.getElementById("ex-cost-otros").value) || 0;

    // 2. Excel Formulas
    const totalIngresos = (800 * inscEst) + (400 * inscGen) + patMaster + patOro + 100000;
    const totalEgresos = costRfid + costApp + costCamisetas + costInfra + costOtros;
    const balance = totalIngresos - totalEgresos;

    // Point of equilibrium formula
    // Costos Fijos Totales (App, Infraestructura, Otros) / (Precio Venta Promedio - Costos Variables por competidor)
    // Para simplificar simulamos una fórmula fija de punto de equilibrio del evento
    const fixedCosts = costApp + costInfra + costOtros;
    const varCostPerCompetitor = (costRfid / 1200) + (costCamisetas / 1200);
    const avgTicketPrice = ((800 * inscEst) + (400 * inscGen)) / 1200;
    
    let eqPoint = 0;
    if (avgTicketPrice > varCostPerCompetitor) {
        eqPoint = Math.round(fixedCosts / (avgTicketPrice - varCostPerCompetitor));
    }

    // 3. Write outputs back to spreadsheet
    document.getElementById("ex-total-ingresos").innerText = formatRD(totalIngresos);
    document.getElementById("ex-total-egresos").innerText = formatRD(totalEgresos);
    
    const balanceCell = document.getElementById("ex-balance");
    balanceCell.innerText = formatRD(balance);
    if (balance < 0) {
        balanceCell.style.color = "var(--neon-red)";
    } else {
        balanceCell.style.color = "var(--neon-green)";
    }

    const eqCell = document.getElementById("ex-punto-equilibrio");
    if (eqCell) {
        eqCell.innerText = eqPoint > 0 ? `${eqPoint} corredores` : "Inviable";
    }

    // 4. Update Dashboard KPIs
    const kpiPresupuesto = document.getElementById("kpi-presupuesto");
    const kpiSuperavit = document.getElementById("kpi-superavit");

    if (kpiPresupuesto) kpiPresupuesto.innerText = formatRD(totalIngresos);
    if (kpiSuperavit) {
        kpiSuperavit.innerText = formatRD(balance);
        kpiSuperavit.style.color = balance < 0 ? "var(--neon-red)" : "var(--neon-green)";
    }
}

function formatRD(value) {
    return "RD$ " + value.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

// ==========================================
// 7. SISTEMA DE KPIS GLOBAL Y NOTIFICACIONES
// ==========================================
function updateGlobalKPIs() {
    const kpiInscritos = document.getElementById("kpi-inscritos");
    if (kpiInscritos) kpiInscritos.innerText = inscritos.length;
}

function showNotification(title, message) {
    // Check if notification box exists
    let container = document.getElementById("notification-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "notification-container";
        container.style.position = "fixed";
        container.style.bottom = "24px";
        container.style.left = "24px";
        container.style.zIndex = "999";
        container.style.display = "flex";
        container.style.flexDirection = "column";
        container.style.gap = "8px";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.style.background = "rgba(15, 23, 42, 0.9)";
    toast.style.backdropFilter = "blur(10px)";
    toast.style.border = "1px solid var(--neon-cyan)";
    toast.style.color = "white";
    toast.style.padding = "14px 20px";
    toast.style.borderRadius = "8px";
    toast.style.boxShadow = "0 8px 24px rgba(0,242,254,0.15)";
    toast.style.fontSize = "13px";
    toast.style.minWidth = "280px";
    toast.style.animation = "slideIn 0.3s ease-out forwards";
    toast.style.borderLeft = "4px solid var(--neon-cyan)";
    
    toast.innerHTML = `
        <strong style="display:block; margin-bottom:4px; color:var(--neon-cyan)">${title}</strong>
        <span>${message}</span>
    `;

    container.appendChild(toast);

    // Auto remove
    setTimeout(() => {
        toast.style.animation = "slideOut 0.3s ease-in forwards";
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 4000);
}

// Add CSS keyframes for notifications
const toastStyle = document.createElement("style");
toastStyle.innerHTML = `
    @keyframes slideIn {
        from { transform: translateX(-100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(-100%); opacity: 0; }
    }
`;
document.head.appendChild(toastStyle);

// ==========================================
// 8. SIMULADOR DE CELULAR INTERACTIVO (UNEV RUN)
// ==========================================
function initPhoneSimulator() {
    const navItems = document.querySelectorAll(".phone-nav-item");
    const tabContents = document.querySelectorAll(".phone-tab-content");
    const rfidBtn = document.getElementById("simular-rfid-btn");
    const sosBtn = document.getElementById("phone-sos-btn");
    const phoneScreenBody = document.getElementById("phone-screen-body");

    // Phone Navigation Tabs switching
    navItems.forEach(item => {
        item.addEventListener("click", () => {
            const targetId = item.getAttribute("data-phone-tab");
            
            navItems.forEach(nav => nav.classList.remove("active"));
            item.classList.add("active");

            tabContents.forEach(tab => {
                tab.classList.remove("active");
                if (tab.id === targetId) {
                    tab.classList.add("active");
                }
            });
        });
    });

    // Helper function to emit high pitch RFID beep sound
    const playBeep = () => {
        try {
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(1000, ctx.currentTime); // 1KHz beep
            gain.gain.setValueAtTime(0.08, ctx.currentTime);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start();
            osc.stop(ctx.currentTime + 0.12);
        } catch (e) {
            console.log("Audio beep failed: blocked by browser security policy.");
        }
    };

    // Wristband RFID Crossover simulation
    if (rfidBtn) {
        rfidBtn.addEventListener("click", () => {
            playBeep();
            
            // Flash screen green
            const originalBg = phoneScreenBody.style.background;
            phoneScreenBody.style.background = "#052e16";
            setTimeout(() => {
                phoneScreenBody.style.background = originalBg;
            }, 300);

            // Add log to control dashboard
            const logTable = document.getElementById("telemetria-rfid");
            if (logTable) {
                if (logTable.innerHTML.includes("Inicia la simulación")) {
                    logTable.innerHTML = "";
                }
                const timeStr = new Date().toLocaleTimeString();
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td><strong>Leandro Fulcar</strong> (Dorsal 4125)</td>
                    <td>Checkpoint KM 5 (La Feria)</td>
                    <td>${timeStr}</td>
                    <td><span class="badge" style="background:#39ff14; color:black; font-weight:700; padding:2px 6px; border-radius:4px; font-size:11px;">CHIP UHF LEÍDO</span></td>
                `;
                logTable.insertBefore(tr, logTable.firstChild);
                
                // Cap log at 6 rows
                if (logTable.children.length > 6) {
                    logTable.removeChild(logTable.lastChild);
                }
            }

            showNotification("Lectura de Chip RFID", "Dorsal #4125 registrado en el Checkpoint del KM 5.");
        });
    }

    // SOS Medical Alert simulation
    if (sosBtn) {
        sosBtn.addEventListener("click", () => {
            const isEmergencyOn = phoneScreenBody.classList.toggle("sos-screen-active");
            
            if (isEmergencyOn) {
                sosBtn.innerText = "SOS ACTIVO";
                sosBtn.style.boxShadow = "0 0 40px #ff3b30, inset 0 0 10px rgba(0,0,0,0.8)";
                
                showNotification("🚨 Alerta SOS Enviada", "Transmitiendo coordenadas GPS y ficha de salud a Cruz Roja...");
                
                // Trigger ambulance dispatch in telemetry log
                setTimeout(() => {
                    const logTable = document.getElementById("telemetria-rfid");
                    if (logTable) {
                        if (logTable.innerHTML.includes("Inicia la simulación")) {
                            logTable.innerHTML = "";
                        }
                        const timeStr = new Date().toLocaleTimeString();
                        const tr = document.createElement("tr");
                        tr.innerHTML = `
                            <td><strong style="color:var(--neon-red)">🚨 Leandro Fulcar (SOS)</strong></td>
                            <td>Malecón KM 3.5 (Obelisco)</td>
                            <td>${timeStr}</td>
                            <td><span class="badge" style="background:#ff3b30; color:white; font-weight:700; padding:2px 6px; border-radius:4px; font-size:11px;">MÉDICOS RUTA</span></td>
                        `;
                        logTable.insertBefore(tr, logTable.firstChild);
                        
                        if (logTable.children.length > 6) {
                            logTable.removeChild(logTable.lastChild);
                        }
                    }
                    showNotification("Cruz Roja Despachada", "Ambulancia M1 reubicada al KM 3.5 del Malecón. ETA: 1m 20s.");
                }, 1500);

            } else {
                sosBtn.innerText = "SOS";
                sosBtn.style.boxShadow = "0 0 25px rgba(255, 59, 48, 0.6), inset 0 0 15px rgba(0,0,0,0.5)";
                showNotification("SOS Desactivado", "Alerta médica finalizada por el atleta.");
            }
        });
    }
}
