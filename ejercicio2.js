// Importamos el prompt
const prompt = require("prompt-sync")();

// PIN correcto de la cuenta
let pinCorrecto = "2580";
let intento;

// Pedimos el PIN al cliente hasta que sea correcto
do {
    intento = prompt("Escribe tu PIN: ");

    // Si el PIN es incorrecto, avisamos al usuario
    if (intento !== pinCorrecto) {
        console.log("PIN incorrecto. Intenta nuevamente.");
    }

} while (intento !== pinCorrecto);

// Cuando sale del bucle, el PIN fue correcto
console.log("¡Bienvenido a la app de Nequi!");