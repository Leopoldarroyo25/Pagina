// Espera a que todo el contenido de la página se cargue
document.addEventListener('DOMContentLoaded', () => {

    // Obtenemos los elementos que vamos a necesitar
    const siBtn = document.getElementById('si-btn');
    const noBtn = document.getElementById('no-btn');
    const preguntaSection = document.getElementById('pregunta');
    const celebracionSection = document.getElementById('celebracion');

    // ¿Qué pasa cuando dicen que SÍ?
    siBtn.addEventListener('click', () => {
        // Ocultamos la sección de la pregunta
        preguntaSection.style.display = 'none';
        // Mostramos la sección de celebración
        celebracionSection.style.display = 'flex';
    });

    // ¿Qué pasa cuando intentan decir que NO?
    noBtn.addEventListener('mouseover', () => {
        // Hacemos que el botón se mueva a una posición aleatoria
        const x = Math.floor(Math.random() * (window.innerWidth - 100));
        const y = Math.floor(Math.random() * (window.innerHeight - 100));
        
        noBtn.style.left = `${x}px`;
        noBtn.style.top = `${y}px`;
    });
});