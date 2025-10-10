// Este mensaje aparecerá en la consola del navegador (Presiona F12 para verla)
console.log("¡La página se ha cargado correctamente!");

// --- Hacemos que el botón funcione ---

// 1. Obtenemos una referencia al botón que tiene el id "miBoton" en el HTML
const miBoton = document.getElementById('miBoton');

// 2. Obtenemos una referencia al título h1
const titulo = document.querySelector('h1');

// 3. Añadimos un "escuchador de eventos" que se activa cuando el usuario hace clic
miBoton.addEventListener('click', () => {
    // 4. Cuando se hace clic, se ejecuta esta función
    titulo.textContent = '¡Has hecho clic!';
    alert('¡Ahora estas conmigo para siempre princesa!');
});