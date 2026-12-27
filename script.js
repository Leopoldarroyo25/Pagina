document.addEventListener('DOMContentLoaded', () => {
    // Elementos del sobre
    const selloCorazon = document.getElementById('sello-corazon');
    const sobre = document.getElementById('sobre');
    const instruccion = document.getElementById('instruccion-sobre');
    const abrirHistoriaBtn = document.getElementById('abrir-historia-btn');
    const pantallaSobre = document.getElementById('pantalla-sobre');
    const contenidoPrincipal = document.getElementById('contenido-principal');

    // 1. Al hacer clic en el corazón del centro, se abre el sobre y sale la carta
    selloCorazon.addEventListener('click', () => {
        sobre.classList.add('abierto');
        instruccion.style.opacity = '0';
    });

    // 2. Al hacer clic en el botón dentro de la carta, pasamos a la página completa
    abrirHistoriaBtn.addEventListener('click', () => {
        pantallaSobre.style.opacity = '0';
        
        // Esperamos a que termine el desvanecimiento para mostrar la historia
        setTimeout(() => {
            pantallaSobre.style.display = 'none';
            contenidoPrincipal.classList.remove('oculto');
        }, 800);
    });

    // --- Lógica de los botones de la propuesta ---
    const siBtn = document.getElementById('si-btn');
    const noBtn = document.getElementById('no-btn');
    const preguntaSection = document.getElementById('pregunta');
    const celebracionSection = document.getElementById('celebracion');

    siBtn.addEventListener('click', () => {
        preguntaSection.style.display = 'none';
        celebracionSection.style.display = 'flex';
    });

    noBtn.addEventListener('mouseover', () => {
        const x = Math.floor(Math.random() * (window.innerWidth - 150));
        const y = Math.floor(Math.random() * (window.innerHeight - 100));
        
        noBtn.style.position = 'fixed';
        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;
    });
    // --- Animación para mostrar fotos al hacer scroll ---
    const fotos = document.querySelectorAll('.foto-item');

    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.2 // La foto aparece cuando se ve al menos el 20%
    });

    fotos.forEach((foto) => {
        observador.observe(foto);
    });
});