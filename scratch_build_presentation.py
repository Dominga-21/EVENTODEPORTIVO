import os
import re



import base64
import subprocess

workspace = r'c:\Users\HP\Desktop\evento deportivo'
html_path = os.path.join(workspace, 'presentacion_evento.html')
css_path = os.path.join(workspace, 'presentacion_estilo.css')
output_html = os.path.join(workspace, 'presentacion_evento_compartible.html')
output_pdf = os.path.join(workspace, 'presentacion_evento_UNEV_2026.pdf')

with open(html_path, 'r', encoding='utf-8') as f:
    html = f.read()

with open(css_path, 'r', encoding='utf-8') as f:
    css = f.read()

# Replace images with base64 data URIs
img_pattern = re.compile(r'images/([a-zA-Z0-9_\-\.]+)')
def replace_img(match):
    filename = match.group(1)
    file_path = os.path.join(workspace, 'images', filename)
    if os.path.exists(file_path):
        ext = filename.split('.')[-1].lower()
        mime = 'image/png' if ext == 'png' else 'image/jpeg'
        with open(file_path, 'rb') as img_f:
            b64 = base64.b64encode(img_f.read()).decode('utf-8')
        return f'data:{mime};base64,{b64}'
    return match.group(0)

html_content = img_pattern.sub(replace_img, html)

# Remove external stylesheet link and external script tag
html_content = re.sub(r'<link\s+rel=["\']stylesheet["\']\s+href=["\']presentacion_estilo\.css["\']\s*/?>', '', html_content)
html_content = re.sub(r'<script\s+src=["\']presentacion_logica\.js["\']\s*></script>', '', html_content)

enhanced_css = css + """

/* === ADAPTACIONES PARA DISPOSITIVOS MÓVILES Y PANTALLAS PEQUEÑAS === */
@media screen and (max-width: 900px) {
    .presentation-header {
        left: 15px;
        right: 15px;
        top: 12px;
    }
    .header-logo span {
        font-size: 11px;
    }
    .slide {
        padding: 60px 15px 75px 15px;
        overflow-y: auto;
        display: block;
    }
    .slide.active {
        display: block;
    }
    .slide-grid {
        grid-template-columns: 1fr;
        gap: 16px;
        height: auto;
    }
    .slide-title {
        font-size: 22px;
        margin-bottom: 12px;
    }
    .slide-desc {
        font-size: 13px;
        margin-bottom: 14px;
    }
    .slide-bullets li {
        font-size: 12px;
    }
    .portada-title {
        font-size: 26px !important;
    }
    .portada-meta {
        grid-template-columns: 1fr;
        gap: 10px;
        margin-top: 20px;
    }
    .slide-visual {
        min-height: 250px;
        max-height: 350px;
    }
    .presentation-controls {
        left: 10px;
        right: 10px;
        bottom: 10px;
    }
    .control-btn {
        width: 38px;
        height: 38px;
        font-size: 14px;
    }
    .extra-tools .tool-btn span.btn-text {
        display: none;
    }
    .extra-tools .tool-btn {
        padding: 8px 10px;
    }
}

/* Barra de herramientas extra para compartir, exportar y proyectar */
.extra-tools {
    display: flex;
    gap: 8px;
    align-items: center;
}

.tool-btn {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid var(--border-color);
    color: var(--text-primary);
    padding: 8px 14px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    transition: all 0.2s ease;
    user-select: none;
}

.tool-btn:hover {
    background: rgba(0, 242, 254, 0.15);
    border-color: var(--neon-cyan);
    color: var(--neon-cyan);
    transform: translateY(-1px);
    box-shadow: 0 0 10px rgba(0, 242, 254, 0.2);
}

/* ESTILOS DE IMPRESIÓN Y EXPORTACIÓN A PDF EXACTO */
@media print {
    @page {
        size: landscape;
        margin: 0;
    }
    *, *::before, *::after {
        -webkit-print-color-adjust: exact !important;
        print-color-adjust: exact !important;
        color-adjust: exact !important;
    }
    html, body {
        width: 100% !important;
        height: auto !important;
        background-color: #060913 !important;
        color: #F8FAFC !important;
        overflow: visible !important;
        margin: 0 !important;
        padding: 0 !important;
    }
    .presentation-container {
        width: 100% !important;
        height: auto !important;
        overflow: visible !important;
        display: block !important;
        position: static !important;
    }
    .slides-wrapper {
        width: 100% !important;
        height: auto !important;
        overflow: visible !important;
        display: block !important;
        position: static !important;
    }
    .slide {
        position: relative !important;
        top: auto !important;
        left: auto !important;
        width: 100vw !important;
        height: 100vh !important;
        min-height: 100vh !important;
        opacity: 1 !important;
        transform: none !important;
        pointer-events: auto !important;
        page-break-after: always !important;
        page-break-inside: avoid !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        box-sizing: border-box !important;
        padding: 40px !important;
    }
    .progress-bar-container,
    .presentation-controls,
    .extra-tools,
    .sim-link-btn {
        display: none !important;
    }
}
"""

extra_controls_html = """
            <div class="extra-tools">
                <button id="pdf-btn" class="tool-btn" title="Descargar o Guardar como PDF de Alta Calidad">
                    <span>🖨️</span> <span class="btn-text">Guardar PDF</span>
                </button>
                <button id="fullscreen-btn" class="tool-btn" title="Activar Pantalla Completa (F)">
                    <span>⛶</span> <span class="btn-text">Pantalla Completa</span>
                </button>
            </div>
"""

enhanced_js = """
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const progressFill = document.querySelector('.progress-bar-fill');
    const slideCounter = document.getElementById('slide-counter');
    const phaseIndicator = document.getElementById('phase-indicator');
    const fullscreenBtn = document.getElementById('fullscreen-btn');
    const pdfBtn = document.getElementById('pdf-btn');
    
    let currentIndex = 0;
    const totalSlides = slides.length;

    const slidePhases = {
        0: 'BIENVENIDA',
        1: 'ANTES - INTRODUCCIÓN',
        2: 'ANTES - PROBLEMA',
        3: 'ANTES - OBJETIVOS',
        4: 'ANTES - VIABILIDAD',
        5: 'ANTES - PLANIFICACIÓN',
        6: 'ANTES - SIMULADOR MS PROJECT',
        7: 'ANTES - GESTIÓN TRELLO',
        8: 'ANTES - SIMULADOR TRELLO',
        9: 'ANTES - REGISTRO DIGITAL',
        10: 'ANTES - SIMULADOR INSCRIPCIONES',
        11: 'DURANTE - OPERACIONES',
        12: 'DURANTE - TELEMETRÍA RFID',
        13: 'DURANTE - SEGURIDAD VIAL',
        14: 'DURANTE - RED MÉDICA',
        15: 'DURANTE - SIMULADOR APP MÓVIL',
        16: 'DURANTE - SIMULADOR MALECÓN',
        17: 'DESPUÉS - SOSTENIBILIDAD',
        18: 'DESPUÉS - FINANZAS EXCEL',
        19: 'DESPUÉS - SIMULADOR EXCEL',
        20: 'DESPUÉS - CIERRE Y MEJORA'
    };

    function updatePresentation() {
        slides.forEach((slide, index) => {
            slide.classList.remove('active', 'past');
            if (index === currentIndex) {
                slide.classList.add('active');
            } else if (index < currentIndex) {
                slide.classList.add('past');
            }
        });

        const progressPercent = totalSlides > 1 ? (currentIndex / (totalSlides - 1)) * 100 : 100;
        if (progressFill) progressFill.style.width = `${progressPercent}%`;

        if (slideCounter) slideCounter.textContent = `Diapositiva ${currentIndex + 1} de ${totalSlides}`;
        if (phaseIndicator) phaseIndicator.textContent = slidePhases[currentIndex] || 'UNEV SMART RUN 2026';

        if (prevBtn) {
            prevBtn.disabled = currentIndex === 0;
            prevBtn.style.opacity = currentIndex === 0 ? '0.3' : '1';
        }
        if (nextBtn) {
            nextBtn.disabled = currentIndex === totalSlides - 1;
            nextBtn.style.opacity = currentIndex === totalSlides - 1 ? '0.3' : '1';
        }
    }

    function nextSlide() {
        if (currentIndex < totalSlides - 1) {
            currentIndex++;
            updatePresentation();
        }
    }

    function prevSlide() {
        if (currentIndex > 0) {
            currentIndex--;
            updatePresentation();
        }
    }

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'Space' || e.key === 'PageDown') {
            nextSlide();
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
            prevSlide();
        } else if (e.key === 'Home') {
            currentIndex = 0;
            updatePresentation();
        } else if (e.key === 'End') {
            currentIndex = totalSlides - 1;
            updatePresentation();
        } else if (e.key === 'f' || e.key === 'F') {
            toggleFullscreen();
        }
    });

    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Fullscreen Toggle
    function toggleFullscreen() {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.log(`Error fullscreen: ${err.message}`);
            });
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    }

    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', toggleFullscreen);
    }

    // PDF Export / Print
    if (pdfBtn) {
        pdfBtn.addEventListener('click', () => {
            window.print();
        });
    }

    // Touch Swipe Navigation for mobile & tablets
    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    document.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const threshold = 50;
        if (touchEndX < touchStartX - threshold) {
            nextSlide();
        } else if (touchEndX > touchStartX + threshold) {
            prevSlide();
        }
    }

    // Click on progress bar to jump directly
    const progressBarContainer = document.querySelector('.progress-bar-container');
    if (progressBarContainer) {
        progressBarContainer.style.cursor = 'pointer';
        progressBarContainer.addEventListener('click', (e) => {
            const rect = progressBarContainer.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const ratio = clickX / rect.width;
            currentIndex = Math.min(totalSlides - 1, Math.max(0, Math.floor(ratio * totalSlides)));
            updatePresentation();
        });
    }

    updatePresentation();
});
"""

# Insert enhanced CSS
html_content = html_content.replace('</head>', f'<style>\n{enhanced_css}\n</style>\n</head>')

# Insert extra tools next to controls
html_content = html_content.replace(
    '<div id="slide-counter" class="control-info">Diapositiva 1 de 20</div>',
    f'<div id="slide-counter" class="control-info">Diapositiva 1 de 21</div>\n{extra_controls_html}'
)

# Insert inline JavaScript
html_content = html_content.replace('</body>', f'<script>\n{enhanced_js}\n</script>\n</body>')

with open(output_html, 'w', encoding='utf-8') as f:
    f.write(html_content)

print(f'HTML standalone created: {output_html} ({os.path.getsize(output_html)} bytes)')

# PDF generation using Chrome or Edge
chrome_path = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
if not os.path.exists(chrome_path):
    chrome_path = r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'

cmd = [
    chrome_path,
    '--headless=new',
    '--disable-gpu',
    '--no-pdf-header-footer',
    f'--print-to-pdf={output_pdf}',
    output_html
]

print('Generating PDF document...')
res = subprocess.run(cmd, capture_output=True, text=True)
if os.path.exists(output_pdf):
    print(f'PDF created successfully: {output_pdf} ({os.path.getsize(output_pdf)} bytes)')
else:
    print('PDF generation failed:', res.stderr)
