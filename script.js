// Elementos del DOM
const skipIntroBtn = document.getElementById('skip-intro');
const introSection = document.getElementById('intro');
const videoIntro = document.getElementById('video-intro');
const heroSection = document.getElementById('hero');
const deshacerMaletaBtn = document.getElementById('deshacer-maleta');
const maletaSection = document.getElementById('maleta');
const menu = document.getElementById('menu');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeLightbox = document.getElementById('close-lightbox');
const compartirBtn = document.getElementById('compartir');

// Función para mostrar/ocultar elementos
function toggleVisibility(element, show) {
    if (show) {
        element.classList.remove('hidden');
    } else {
        element.classList.add('hidden');
    }
}

// Función para hacer scroll suave
function smoothScroll(target) {
    const element = document.getElementById(target);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// Saltar intro
skipIntroBtn.addEventListener('click', () => {
    videoIntro.pause();
    videoIntro.currentTime = 0;
    toggleVisibility(introSection, false);
    toggleVisibility(heroSection, true);
    toggleVisibility(maletaSection, true);
    toggleVisibility(menu, true);
});

// Ir a la maleta desde hero
deshacerMaletaBtn.addEventListener('click', () => {
    smoothScroll('maleta');
});

// Hotspots de la maleta - Interactividad
document.querySelectorAll('.hotspot').forEach(hotspot => {
    hotspot.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = hotspot.getAttribute('data-target');
        smoothScroll(targetId);
    });
    
    // Feedback visual mejorado
    hotspot.addEventListener('mouseenter', function() {
        this.style.cursor = 'pointer';
    });
});

// Scroll suave para enlaces del menú
document.querySelectorAll('.menu a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        smoothScroll(targetId);
    });
});

// Control de videos: pausar otros cuando uno se reproduce
const allVideos = document.querySelectorAll('video');
allVideos.forEach(video => {
    video.addEventListener('play', () => {
        allVideos.forEach(otherVideo => {
            if (otherVideo !== video && !otherVideo.paused) {
                otherVideo.pause();
            }
        });
    });
});

// Control de audios: similar a videos
const allAudios = document.querySelectorAll('audio');
allAudios.forEach(audio => {
    audio.addEventListener('play', () => {
        allAudios.forEach(otherAudio => {
            if (otherAudio !== audio && !otherAudio.paused) {
                otherAudio.pause();
            }
        });
    });
});

// Lightbox para fotos
document.querySelectorAll('[data-lightbox]').forEach(img => {
    img.addEventListener('click', () => {
        if (img.tagName === 'IMG') {
            lightboxImg.src = img.src;
            toggleVisibility(lightbox, true);
            lightbox.classList.add('show');
        }
    });
});

// Cerrar lightbox
closeLightbox.addEventListener('click', () => {
    toggleVisibility(lightbox, false);
    lightbox.classList.remove('show');
});

lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        toggleVisibility(lightbox, false);
        lightbox.classList.remove('show');
    }
});

// Cerrar lightbox con tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) {
        toggleVisibility(lightbox, false);
        lightbox.classList.remove('show');
    }
});

// Compartir mensaje en la sección participativa
compartirBtn.addEventListener('click', () => {
    const mensaje = document.getElementById('mensaje-usuario').value;
    if (mensaje.trim()) {
        // Guardar en localStorage para persistencia
        let mensajes = JSON.parse(localStorage.getItem('tfm-mensajes')) || [];
        mensajes.push({
            texto: mensaje,
            fecha: new Date().toLocaleDateString('es-ES')
        });
        localStorage.setItem('tfm-mensajes', JSON.stringify(mensajes));
        
        alert('¡Gracias por compartir tu historia! Tu voz ahora forma parte de esta memoria colectiva.');
        document.getElementById('mensaje-usuario').value = '';
    } else {
        alert('Por favor, escribe un mensaje antes de compartir.');
    }
});

// Permitir compartir con Enter
document.getElementById('mensaje-usuario').addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key === 'Enter') {
        compartirBtn.click();
    }
});

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    // Asegurar que el intro esté visible al cargar
    toggleVisibility(introSection, true);
    toggleVisibility(heroSection, false);
    toggleVisibility(maletaSection, false);
    toggleVisibility(menu, false);
    toggleVisibility(lightbox, false);
    
    // Log de verificación
    console.log('TFM2026 Cargado correctamente');
    console.log('Hotspots disponibles:', document.querySelectorAll('.hotspot').length);
});