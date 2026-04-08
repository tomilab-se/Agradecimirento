// 1. Seleccionamos los elementos que vamos a manipular
const magicButton = document.getElementById('magicButton');
const mainText = document.getElementById('main-text');
const container = document.body;

// 2. Función para crear la "lluvia" de amor
function crearElementoCaida(simbolo) {
    const elemento = document.createElement('div');
    
    // Configuramos el estilo del elemento (corazón o flor)
    elemento.innerText = simbolo;
    elemento.style.position = 'fixed';
    elemento.style.top = '-50px'; // Empieza fuera de la pantalla
    elemento.style.left = Math.random() * 100 + 'vw'; // Posición horizontal aleatoria
    elemento.style.fontSize = Math.random() * 20 + 20 + 'px'; // Tamaños variados
    elemento.style.zIndex = '999';
    elemento.style.pointerEvents = 'none'; // Para que no estorben al hacer clic
    elemento.style.transition = 'transform 5s linear, opacity 5s';
    
    container.appendChild(elemento);

    // Animación de caída con un pequeño retraso para que se procese el DOM
    setTimeout(() => {
        elemento.style.transform = translateY(110vh) rotate(${Math.random() * 360}deg);
        elemento.style.opacity = '0';
    }, 100);

    // Limpiamos el HTML borrando el elemento cuando termine de caer
    setTimeout(() => {
        elemento.remove();
    }, 5500);
}

// 3. Lo que pasa cuando se hace clic en el botón
magicButton.addEventListener('click', () => {
    
    // Cambiamos el mensaje con una transición elegante
    mainText.style.opacity = '0';
    
    setTimeout(() => {
        mainText.innerHTML = `
            <strong>Gracias por ser mi motivo para mejorar cada día.</strong><br><br>
            Sos esa persona que llegó a darle color a mi mundo de código y sistemas. 
            Prometo cuidar cada detalle y seguir construyendo este futuro juntos. 
            ¡Te quiero muchísimo!
        `;
        mainText.style.color = '#d81b60';
        mainText.style.fontWeight = 'bold';
        mainText.style.opacity = '1';
    }, 500);

    // Cambiamos el texto del botón
    magicButton.innerText = "¡Te amo! ❤️";
    magicButton.style.transform = "scale(1.2)";

    // Lanzamos la lluvia de corazones y flores (50 elementos)
    const simbolos = ['❤️', '🌸', '💖', '✨', '🌹', '🌷'];
    
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            const simboloAleatorio = simbolos[Math.floor(Math.random() * simbolos.length)];
            crearElementoCaida(simboloAleatorio);
        }, i * 100); // Salen uno tras otro
    }
});