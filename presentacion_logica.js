document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const progressFill = document.querySelector('.progress-bar-fill');
    const slideCounter = document.getElementById('slide-counter');
    const phaseIndicator = document.getElementById('phase-indicator');
    
    let currentIndex = 0;
    const totalSlides = slides.length;

    // Define phases for each slide (22 slides total)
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
        20: 'DESPUÉS - APLICACIÓN ENTRENAMIENTO',
        21: 'DESPUÉS - CIERRE Y MEJORA'
    };

    function updatePresentation() {
        // Update slides classes
        slides.forEach((slide, index) => {
            slide.classList.remove('active', 'past');
            if (index === currentIndex) {
                slide.classList.add('active');
            } else if (index < currentIndex) {
                slide.classList.add('past');
            }
        });

        // Update progress bar
        const progressPercent = (currentIndex / (totalSlides - 1)) * 100;
        progressFill.style.width = `${progressPercent}%`;

        // Update slide count text
        slideCounter.textContent = `Diapositiva ${currentIndex + 1} de ${totalSlides}`;

        // Update phase label
        phaseIndicator.textContent = slidePhases[currentIndex] || 'FASE DEL PROYECTO';

        // Disable buttons at edges
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex === totalSlides - 1;
        
        prevBtn.style.opacity = currentIndex === 0 ? '0.3' : '1';
        nextBtn.style.opacity = currentIndex === totalSlides - 1 ? '0.3' : '1';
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
        if (e.key === 'ArrowRight' || e.key === 'Space') {
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            prevSlide();
        }
    });

    // Button clicks
    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    // Initial state
    updatePresentation();
});
